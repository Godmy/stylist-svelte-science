<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { ANALYTICS_CONTENT } from '$stylist/analytics/const/record/analytics-content';
	import MetricCalculator from '$stylist/analytics/component/organism/metric-calculator/index.svelte';
	import { createMetricFields } from '$stylist/analytics/function/create/metric-fields';
	import { createMetricResults } from '$stylist/analytics/function/create/metric-results';
	import { countUnitEconomics } from '$stylist/analytics/function/count/unit-economics';
	import { ANALYTICS_UNIT_ECONOMICS_METRIC } from '$stylist/analytics/const/preset/unit-economics-metric';
	import { ANALYTICS_UNIT_ECONOMICS_MESSAGE } from '$stylist/analytics/const/record/unit-economics-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeUnitEconomics } from '$stylist/analytics/interface/recipe/unit-economics';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeUnitEconomics = $props();
	const t = useMessage(ANALYTICS_UNIT_ECONOMICS_MESSAGE);
	const fields = $derived(createMetricFields(ANALYTICS_UNIT_ECONOMICS_METRIC.fields, values, t));
	const results = $derived(createMetricResults(ANALYTICS_UNIT_ECONOMICS_METRIC.results, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['analytics-unit-economics', className].filter(Boolean).join(' ')}
>
	<MetricCalculator {fields} {results} compute={countUnitEconomics} {onchange} />
	{#if guide}
		<FrameworkGuide library={ANALYTICS_CONTENT} family="unit-economics" />
	{/if}
</FrameworkPanel>
