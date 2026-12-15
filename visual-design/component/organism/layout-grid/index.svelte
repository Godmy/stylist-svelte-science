<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { VISUAL_DESIGN_CONTENT } from '$stylist/visual-design/const/record/visual-design-content';
	import MetricCalculator from '$stylist/analytics/component/organism/metric-calculator/index.svelte';
	import { createMetricFields } from '$stylist/analytics/function/create/metric-fields';
	import { createMetricResults } from '$stylist/analytics/function/create/metric-results';
	import { countLayoutGrid } from '$stylist/visual-design/function/count/layout-grid';
	import { VISUAL_DESIGN_LAYOUT_GRID_METRIC } from '$stylist/visual-design/const/preset/layout-grid-metric';
	import { VISUAL_DESIGN_LAYOUT_GRID_MESSAGE } from '$stylist/visual-design/const/record/layout-grid-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeLayoutGrid } from '$stylist/visual-design/interface/recipe/layout-grid';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeLayoutGrid = $props();
	const t = useMessage(VISUAL_DESIGN_LAYOUT_GRID_MESSAGE);
	const fields = $derived(createMetricFields(VISUAL_DESIGN_LAYOUT_GRID_METRIC.fields, values, t));
	const results = $derived(createMetricResults(VISUAL_DESIGN_LAYOUT_GRID_METRIC.results, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['visual-design-layout-grid', className].filter(Boolean).join(' ')}
>
	<MetricCalculator {fields} {results} compute={countLayoutGrid} {onchange} />
	{#if guide}
		<FrameworkGuide library={VISUAL_DESIGN_CONTENT} family="layout-grid" />
	{/if}
</FrameworkPanel>
