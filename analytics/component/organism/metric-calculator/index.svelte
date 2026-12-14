<script lang="ts">
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlFieldset from '$stylist/html/component/molecule/fieldset/index.svelte';
	import HtmlLegend from '$stylist/html/component/atom/legend/index.svelte';
	import HtmlLabel from '$stylist/html/component/atom/label/index.svelte';
	import HtmlSpan from '$stylist/html/component/atom/span/index.svelte';
	import HtmlOutput from '$stylist/html/component/atom/output/index.svelte';
	import NumberInput from '$stylist/input/component/molecule/number-input/index.svelte';
	import createMetricCalculatorState from '$stylist/analytics/component/organism/metric-calculator/state.svelte';
	import { ANALYTICS_METRIC_CALCULATOR_MESSAGE } from '$stylist/analytics/const/record/metric-calculator-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeMetricCalculator } from '$stylist/analytics/interface/recipe/metric-calculator';

	let props: RecipeMetricCalculator = $props();
	const state = createMetricCalculatorState(() => props);
	const t = useMessage(ANALYTICS_METRIC_CALCULATOR_MESSAGE);
</script>

<HtmlDiv class={['analytics-metric-calculator', props.class].filter(Boolean).join(' ')}>
	<HtmlFieldset class="analytics-metric-calculator__inputs">
		<HtmlLegend>{props.inputsLabel ?? t('inputs')}</HtmlLegend>
		{#each props.fields as field (field.id)}
			<HtmlLabel class="analytics-metric-calculator__field">
				<HtmlSpan class="analytics-metric-calculator__label">{field.label}</HtmlSpan>
				<NumberInput
					value={state.values[field.id]}
					min={field.min ?? 0}
					step={field.step ?? 1}
					aria-label={field.label}
					onValueInput={(value) => state.update(field.id, value)}
				/>
				{#if field.unit}<HtmlSpan class="analytics-metric-calculator__unit">{field.unit}</HtmlSpan
					>{/if}
			</HtmlLabel>
		{/each}
	</HtmlFieldset>
	<HtmlFieldset class="analytics-metric-calculator__results">
		<HtmlLegend>{props.resultsLabel ?? t('results')}</HtmlLegend>
		{#each props.results as result (result.id)}
			<HtmlDiv class="analytics-metric-calculator__result" data-result={result.id}>
				<HtmlSpan class="analytics-metric-calculator__label">{result.label}</HtmlSpan>
				<HtmlOutput class="analytics-metric-calculator__value"
					>{state.show(result, t('unavailable'))}</HtmlOutput
				>
				{#if result.hint}<HtmlSpan class="analytics-metric-calculator__hint">{result.hint}</HtmlSpan
					>{/if}
			</HtmlDiv>
		{/each}
	</HtmlFieldset>
</HtmlDiv>

<style>
	:global(.analytics-metric-calculator) {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: var(--space-4);
	}
	:global(.analytics-metric-calculator__inputs),
	:global(.analytics-metric-calculator__results) {
		display: grid;
		align-content: start;
		gap: var(--space-3);
		margin: 0;
		padding: var(--space-4);
		border: 1px solid var(--color-border-primary);
		border-radius: var(--radius-2, 0.5rem);
	}
	:global(.analytics-metric-calculator__field),
	:global(.analytics-metric-calculator__result) {
		display: grid;
		grid-template-columns: minmax(8rem, 1fr) minmax(7rem, 10rem) auto;
		gap: var(--space-2);
		align-items: center;
	}
	:global(.analytics-metric-calculator__label) {
		color: var(--color-text-secondary);
	}
	:global(.analytics-metric-calculator__value) {
		font-size: 1.125em;
		font-weight: var(--font-weight-semibold, 600);
		font-variant-numeric: tabular-nums;
	}
	:global(.analytics-metric-calculator__hint) {
		grid-column: 1 / -1;
		color: var(--color-text-tertiary);
		font-size: 0.8125em;
	}
</style>
