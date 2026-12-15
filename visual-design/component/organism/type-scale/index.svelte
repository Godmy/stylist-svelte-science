<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { VISUAL_DESIGN_CONTENT } from '$stylist/visual-design/const/record/visual-design-content';
	import MetricCalculator from '$stylist/analytics/component/organism/metric-calculator/index.svelte';
	import { createMetricFields } from '$stylist/analytics/function/create/metric-fields';
	import { createMetricResults } from '$stylist/analytics/function/create/metric-results';
	import { countTypeScale } from '$stylist/visual-design/function/count/type-scale';
	import { VISUAL_DESIGN_TYPE_SCALE_METRIC } from '$stylist/visual-design/const/preset/type-scale-metric';
	import { VISUAL_DESIGN_TYPE_SCALE_MESSAGE } from '$stylist/visual-design/const/record/type-scale-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeTypeScale } from '$stylist/visual-design/interface/recipe/type-scale';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeTypeScale = $props();
	const t = useMessage(VISUAL_DESIGN_TYPE_SCALE_MESSAGE);
	const fields = $derived(createMetricFields(VISUAL_DESIGN_TYPE_SCALE_METRIC.fields, values, t));
	const results = $derived(createMetricResults(VISUAL_DESIGN_TYPE_SCALE_METRIC.results, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['visual-design-type-scale', className].filter(Boolean).join(' ')}
>
	<MetricCalculator {fields} {results} compute={countTypeScale} {onchange} />
	{#if guide}
		<FrameworkGuide library={VISUAL_DESIGN_CONTENT} family="type-scale" />
	{/if}
</FrameworkPanel>
