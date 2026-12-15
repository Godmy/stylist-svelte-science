<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { SALES_FUNNELS_CONTENT } from '$stylist/sales-funnels/const/record/sales-funnels-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import PyramidLayout from '$stylist/layout/component/organism/pyramid-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { mergeFrameworkBlockValues } from '$stylist/marketing/function/merge/framework-block-values';
	import { TOKEN_SALES_FUNNELS_PRODUCT_LADDER_ZONE } from '$stylist/sales-funnels/const/array/product-ladder-zone';
	import { SALES_FUNNELS_PRODUCT_LADDER_MESSAGE } from '$stylist/sales-funnels/const/record/product-ladder-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeProductLadder } from '$stylist/sales-funnels/interface/recipe/product-ladder';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		values
	}: RecipeProductLadder = $props();
	const t = useMessage(SALES_FUNNELS_PRODUCT_LADDER_MESSAGE);
	const blocks = $derived(
		mergeFrameworkBlockValues(
			createMarketingFrameworkBlocks(TOKEN_SALES_FUNNELS_PRODUCT_LADDER_ZONE, entries, t, {
				core: 'accent'
			}),
			values
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['sales-funnels-product-ladder', className].filter(Boolean).join(' ')}
>
	<PyramidLayout {blocks} direction="down" empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={SALES_FUNNELS_CONTENT}
			family="product-ladder"
			labels={createFrameworkLabelRecord(TOKEN_SALES_FUNNELS_PRODUCT_LADDER_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
