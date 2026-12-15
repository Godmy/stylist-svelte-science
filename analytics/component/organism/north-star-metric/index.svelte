<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { ANALYTICS_CONTENT } from '$stylist/analytics/const/record/analytics-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_ANALYTICS_NORTH_STAR_METRIC_ZONE } from '$stylist/analytics/const/array/north-star-metric-zone';
	import { ANALYTICS_NORTH_STAR_METRIC_MESSAGE } from '$stylist/analytics/const/record/north-star-metric-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeNorthStarMetric } from '$stylist/analytics/interface/recipe/north-star-metric';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		subject
	}: RecipeNorthStarMetric = $props();
	const t = useMessage(ANALYTICS_NORTH_STAR_METRIC_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_ANALYTICS_NORTH_STAR_METRIC_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['analytics-north-star-metric', className].filter(Boolean).join(' ')}
>
	<RadialLayout
		{blocks}
		shape="polygon"
		centerTitle={subject ?? t('center')}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={ANALYTICS_CONTENT}
			family="north-star-metric"
			labels={createFrameworkLabelRecord(TOKEN_ANALYTICS_NORTH_STAR_METRIC_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
