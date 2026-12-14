<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_MARKETING_PESTLE_ZONE } from '$stylist/marketing/const/array/pestle-zone';
	import { MARKETING_PESTLE_ANALYSIS_MESSAGE } from '$stylist/marketing/const/record/pestle-analysis-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipePestleAnalysis } from '$stylist/marketing/interface/recipe/pestle-analysis';

	let {
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipePestleAnalysis = $props();
	const t = useMessage(MARKETING_PESTLE_ANALYSIS_MESSAGE);
	const blocks = $derived(createMarketingFrameworkBlocks(TOKEN_MARKETING_PESTLE_ZONE, entries, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-pestle-analysis', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={3} empty={t('empty')} {block} />
</FrameworkPanel>
