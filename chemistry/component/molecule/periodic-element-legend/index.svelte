<script lang="ts">
	import type { RecipePeriodicElementLegend } from '$stylist/chemistry/interface/recipe/periodic-element-legend';
	import { PERIODIC_ELEMENT_CATEGORY_ACCENT } from '$stylist/chemistry/const/record/periodic-element-category-accent';
	import PeriodicElementType from '$stylist/chemistry/component/atom/periodic-element-type/index.svelte';

	import createPeriodicElementLegendComponentState from '$stylist/chemistry/component/molecule/periodic-element-legend/state.svelte';

	let props: RecipePeriodicElementLegend = $props();

	const state = createPeriodicElementLegendComponentState(() => props);
</script>

<div
	{...state.restProps}
	class="c-periodic-element-legend {props.class ?? ''}"
	aria-label={state.t('label')}
>
	{#each props.categories as category, categoryIndex (categoryIndex)}
		<PeriodicElementType
			{category}
			accent={PERIODIC_ELEMENT_CATEGORY_ACCENT[category]}
			selected={props.selectedCategory === category}
			onSelect={props.onCategorySelect}
		/>
	{/each}
</div>

<style>
	.c-periodic-element-legend {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}
</style>
