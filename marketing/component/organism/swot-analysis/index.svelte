<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_MARKETING_SWOT_ZONE } from '$stylist/marketing/const/array/swot-zone';
	import { MARKETING_SWOT_ANALYSIS_MESSAGE } from '$stylist/marketing/const/record/swot-analysis-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeSwotAnalysis } from '$stylist/marketing/interface/recipe/swot-analysis';

	let { entries, title, description, block, class: className = '' }: RecipeSwotAnalysis = $props();
	const t = useMessage(MARKETING_SWOT_ANALYSIS_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_MARKETING_SWOT_ZONE, entries, t, {
			strengths: 'positive',
			weaknesses: 'negative',
			opportunities: 'positive',
			threats: 'negative'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-swot-analysis', className].filter(Boolean).join(' ')}
>
	<MatrixLayout
		{blocks}
		columns={2}
		rowLabels={[t('internal'), t('external')]}
		columnLabels={[t('helpful'), t('harmful')]}
		empty={t('empty')}
		{block}
	/>
</FrameworkPanel>
