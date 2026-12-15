<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createAudienceSegmentProductBlocks } from '$stylist/audience/function/create/segment-product-blocks';
	import { TOKEN_AUDIENCE_SEGMENT_PRODUCT_MATRIX_ZONE } from '$stylist/audience/const/array/segment-product-matrix-zone';
	import { AUDIENCE_SEGMENT_PRODUCT_MATRIX_MESSAGE } from '$stylist/audience/const/record/segment-product-matrix-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeSegmentProductMatrix } from '$stylist/audience/interface/recipe/segment-product-matrix';

	let {
		guide = true,
		segments,
		products,
		cells,
		title,
		description,
		block,
		class: className = ''
	}: RecipeSegmentProductMatrix = $props();
	const t = useMessage(AUDIENCE_SEGMENT_PRODUCT_MATRIX_MESSAGE);
	const blocks = $derived(createAudienceSegmentProductBlocks(segments, products, cells, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-segment-product-matrix', className].filter(Boolean).join(' ')}
>
	<MatrixLayout
		{blocks}
		columns={Math.max(1, products.length)}
		columnLabels={products.map((product) => product.title)}
		rowLabels={segments.map((segment) => segment.title)}
		xAxis={t('products')}
		yAxis={t('segments')}
		empty=""
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={AUDIENCE_CONTENT}
			family="segment-product-matrix"
			labels={createFrameworkLabelRecord(TOKEN_AUDIENCE_SEGMENT_PRODUCT_MATRIX_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
