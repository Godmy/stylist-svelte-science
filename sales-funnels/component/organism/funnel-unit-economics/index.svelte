<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { SALES_FUNNELS_CONTENT } from '$stylist/sales-funnels/const/record/sales-funnels-content';
	import MetricCalculator from '$stylist/analytics/component/organism/metric-calculator/index.svelte';
	import { createMetricFields } from '$stylist/analytics/function/create/metric-fields';
	import { createMetricResults } from '$stylist/analytics/function/create/metric-results';
	import { countFunnelUnitEconomics } from '$stylist/sales-funnels/function/count/funnel-unit-economics';
	import { SALES_FUNNELS_FUNNEL_UNIT_ECONOMICS_METRIC } from '$stylist/sales-funnels/const/preset/funnel-unit-economics-metric';
	import { SALES_FUNNELS_FUNNEL_UNIT_ECONOMICS_MESSAGE } from '$stylist/sales-funnels/const/record/funnel-unit-economics-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeFunnelUnitEconomics } from '$stylist/sales-funnels/interface/recipe/funnel-unit-economics';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeFunnelUnitEconomics = $props();
	const t = useMessage(SALES_FUNNELS_FUNNEL_UNIT_ECONOMICS_MESSAGE);
	const fields = $derived(
		createMetricFields(SALES_FUNNELS_FUNNEL_UNIT_ECONOMICS_METRIC.fields, values, t)
	);
	const results = $derived(
		createMetricResults(SALES_FUNNELS_FUNNEL_UNIT_ECONOMICS_METRIC.results, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['sales-funnels-funnel-unit-economics', className].filter(Boolean).join(' ')}
>
	<MetricCalculator {fields} {results} compute={countFunnelUnitEconomics} {onchange} />
	{#if guide}
		<FrameworkGuide library={SALES_FUNNELS_CONTENT} family="funnel-unit-economics" />
	{/if}
</FrameworkPanel>
