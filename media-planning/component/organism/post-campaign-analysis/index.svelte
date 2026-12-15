<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MEDIA_PLANNING_CONTENT } from '$stylist/media-planning/const/record/media-planning-content';
	import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
	import { MEDIA_PLANNING_POST_CAMPAIGN_ANALYSIS_MESSAGE } from '$stylist/media-planning/const/record/post-campaign-analysis-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipePostCampaignAnalysis } from '$stylist/media-planning/interface/recipe/post-campaign-analysis';

	let {
		guide = true,
		items,
		max = 100,
		title,
		description,
		class: className = ''
	}: RecipePostCampaignAnalysis = $props();
	const t = useMessage(MEDIA_PLANNING_POST_CAMPAIGN_ANALYSIS_MESSAGE);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['media-planning-post-campaign-analysis', className].filter(Boolean).join(' ')}
>
	<ScaleLayout {items} {max} summaryLabel={t('summary')} />
	{#if guide}
		<FrameworkGuide library={MEDIA_PLANNING_CONTENT} family="post-campaign-analysis" />
	{/if}
</FrameworkPanel>
