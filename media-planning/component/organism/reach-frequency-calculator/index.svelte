<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MEDIA_PLANNING_CONTENT } from '$stylist/media-planning/const/record/media-planning-content';
	import MetricCalculator from '$stylist/analytics/component/organism/metric-calculator/index.svelte';
	import { createMetricFields } from '$stylist/analytics/function/create/metric-fields';
	import { createMetricResults } from '$stylist/analytics/function/create/metric-results';
	import { countReachFrequency } from '$stylist/media-planning/function/count/reach-frequency';
	import { MEDIA_PLANNING_REACH_FREQUENCY_CALCULATOR_METRIC } from '$stylist/media-planning/const/preset/reach-frequency-calculator-metric';
	import { MEDIA_PLANNING_REACH_FREQUENCY_CALCULATOR_MESSAGE } from '$stylist/media-planning/const/record/reach-frequency-calculator-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeReachFrequencyCalculator } from '$stylist/media-planning/interface/recipe/reach-frequency-calculator';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeReachFrequencyCalculator = $props();
	const t = useMessage(MEDIA_PLANNING_REACH_FREQUENCY_CALCULATOR_MESSAGE);
	const fields = $derived(
		createMetricFields(MEDIA_PLANNING_REACH_FREQUENCY_CALCULATOR_METRIC.fields, values, t)
	);
	const results = $derived(
		createMetricResults(MEDIA_PLANNING_REACH_FREQUENCY_CALCULATOR_METRIC.results, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['media-planning-reach-frequency-calculator', className].filter(Boolean).join(' ')}
>
	<MetricCalculator {fields} {results} compute={countReachFrequency} {onchange} />
	{#if guide}
		<FrameworkGuide library={MEDIA_PLANNING_CONTENT} family="reach-frequency-calculator" />
	{/if}
</FrameworkPanel>
