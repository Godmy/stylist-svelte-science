<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_AUDIENCE_SEGMENT_ATTRACTIVENESS_MATRIX_ZONE } from '$stylist/audience/const/array/segment-attractiveness-matrix-zone';
	import { AUDIENCE_SEGMENT_ATTRACTIVENESS_MATRIX_MESSAGE } from '$stylist/audience/const/record/segment-attractiveness-matrix-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeSegmentAttractivenessMatrix } from '$stylist/audience/interface/recipe/segment-attractiveness-matrix';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeSegmentAttractivenessMatrix = $props();
	const t = useMessage(AUDIENCE_SEGMENT_ATTRACTIVENESS_MATRIX_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_AUDIENCE_SEGMENT_ATTRACTIVENESS_MATRIX_ZONE, entries, t, {
			highStrong: 'positive',
			highAverage: 'positive',
			mediumStrong: 'positive',
			mediumWeak: 'negative',
			lowAverage: 'negative',
			lowWeak: 'negative'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-segment-attractiveness-matrix', className].filter(Boolean).join(' ')}
>
	<MatrixLayout
		{blocks}
		columns={3}
		columnLabels={[t('strong'), t('average'), t('weak')]}
		rowLabels={[t('high'), t('medium'), t('low')]}
		xAxis={t('xAxis')}
		yAxis={t('yAxis')}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={AUDIENCE_CONTENT}
			family="segment-attractiveness-matrix"
			labels={createFrameworkLabelRecord(TOKEN_AUDIENCE_SEGMENT_ATTRACTIVENESS_MATRIX_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
