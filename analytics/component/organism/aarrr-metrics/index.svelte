<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { ANALYTICS_CONTENT } from '$stylist/analytics/const/record/analytics-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { mergeFrameworkBlockValues } from '$stylist/marketing/function/merge/framework-block-values';
	import { TOKEN_ANALYTICS_AARRR_METRICS_ZONE } from '$stylist/analytics/const/array/aarrr-metrics-zone';
	import { ANALYTICS_AARRR_METRICS_MESSAGE } from '$stylist/analytics/const/record/aarrr-metrics-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeAarrrMetrics } from '$stylist/analytics/interface/recipe/aarrr-metrics';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		values
	}: RecipeAarrrMetrics = $props();
	const t = useMessage(ANALYTICS_AARRR_METRICS_MESSAGE);
	const blocks = $derived(
		mergeFrameworkBlockValues(
			createMarketingFrameworkBlocks(TOKEN_ANALYTICS_AARRR_METRICS_ZONE, entries, t),
			values
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['analytics-aarrr-metrics', className].filter(Boolean).join(' ')}
>
	<FlowLayout {blocks} variant="funnel" empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={ANALYTICS_CONTENT}
			family="aarrr-metrics"
			labels={createFrameworkLabelRecord(TOKEN_ANALYTICS_AARRR_METRICS_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
