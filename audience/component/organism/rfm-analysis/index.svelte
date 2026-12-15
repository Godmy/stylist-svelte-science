<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { mergeFrameworkBlockValues } from '$stylist/marketing/function/merge/framework-block-values';
	import { createSelectionTones } from '$stylist/marketing/function/create/selection-tones';
	import { TOKEN_AUDIENCE_RFM_ANALYSIS_ZONE } from '$stylist/audience/const/array/rfm-analysis-zone';
	import { AUDIENCE_RFM_ANALYSIS_MESSAGE } from '$stylist/audience/const/record/rfm-analysis-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeRfmAnalysis } from '$stylist/audience/interface/recipe/rfm-analysis';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		values,
		selected
	}: RecipeRfmAnalysis = $props();
	const t = useMessage(AUDIENCE_RFM_ANALYSIS_MESSAGE);
	const blocks = $derived(
		mergeFrameworkBlockValues(
			createMarketingFrameworkBlocks(
				TOKEN_AUDIENCE_RFM_ANALYSIS_ZONE,
				entries,
				t,
				createSelectionTones(selected)
			),
			values
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-rfm-analysis', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={3} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={AUDIENCE_CONTENT}
			family="rfm-analysis"
			labels={createFrameworkLabelRecord(TOKEN_AUDIENCE_RFM_ANALYSIS_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
