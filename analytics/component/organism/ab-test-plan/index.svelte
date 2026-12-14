<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import MetricCalculator from '$stylist/analytics/component/organism/metric-calculator/index.svelte';
	import { createMetricFields } from '$stylist/analytics/function/create/metric-fields';
	import { createMetricResults } from '$stylist/analytics/function/create/metric-results';
	import { countAbTestPlan } from '$stylist/analytics/function/count/ab-test-plan';
	import { ANALYTICS_AB_TEST_PLAN_METRIC } from '$stylist/analytics/const/preset/ab-test-plan-metric';
	import { ANALYTICS_AB_TEST_PLAN_MESSAGE } from '$stylist/analytics/const/record/ab-test-plan-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeAbTestPlan } from '$stylist/analytics/interface/recipe/ab-test-plan';

	let { values, onchange, title, description, class: className = '' }: RecipeAbTestPlan = $props();
	const t = useMessage(ANALYTICS_AB_TEST_PLAN_MESSAGE);
	const fields = $derived(createMetricFields(ANALYTICS_AB_TEST_PLAN_METRIC.fields, values, t));
	const results = $derived(createMetricResults(ANALYTICS_AB_TEST_PLAN_METRIC.results, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['analytics-ab-test-plan', className].filter(Boolean).join(' ')}
>
	<MetricCalculator {fields} {results} compute={countAbTestPlan} {onchange} />
</FrameworkPanel>
