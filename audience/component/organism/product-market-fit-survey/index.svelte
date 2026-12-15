<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import MetricCalculator from '$stylist/analytics/component/organism/metric-calculator/index.svelte';
	import { createMetricFields } from '$stylist/analytics/function/create/metric-fields';
	import { createMetricResults } from '$stylist/analytics/function/create/metric-results';
	import { countProductMarketFit } from '$stylist/audience/function/count/product-market-fit';
	import { AUDIENCE_PRODUCT_MARKET_FIT_SURVEY_METRIC } from '$stylist/audience/const/preset/product-market-fit-survey-metric';
	import { AUDIENCE_PRODUCT_MARKET_FIT_SURVEY_MESSAGE } from '$stylist/audience/const/record/product-market-fit-survey-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeProductMarketFitSurvey } from '$stylist/audience/interface/recipe/product-market-fit-survey';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeProductMarketFitSurvey = $props();
	const t = useMessage(AUDIENCE_PRODUCT_MARKET_FIT_SURVEY_MESSAGE);
	const fields = $derived(
		createMetricFields(AUDIENCE_PRODUCT_MARKET_FIT_SURVEY_METRIC.fields, values, t)
	);
	const results = $derived(
		createMetricResults(AUDIENCE_PRODUCT_MARKET_FIT_SURVEY_METRIC.results, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-product-market-fit-survey', className].filter(Boolean).join(' ')}
>
	<MetricCalculator {fields} {results} compute={countProductMarketFit} {onchange} />
	{#if guide}
		<FrameworkGuide library={AUDIENCE_CONTENT} family="product-market-fit-survey" />
	{/if}
</FrameworkPanel>
