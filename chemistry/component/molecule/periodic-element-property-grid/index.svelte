<script lang="ts">
	import type { RecipePeriodicElementPropertyGrid } from '$stylist/chemistry/interface/recipe/periodic-element-property-grid';
	import ChemicalProperty from '$stylist/chemistry/component/atom/chemical-property/index.svelte';
	import createPeriodicElementPropertyGridComponentState from '$stylist/chemistry/component/molecule/periodic-element-property-grid/state.svelte';

	let props: RecipePeriodicElementPropertyGrid = $props();

	const state = createPeriodicElementPropertyGridComponentState(() => props);
</script>

<div {...state.restProps} class="c-periodic-element-property-grid {props.class ?? ''}">
	{#each props.properties as property, propertyIndex (propertyIndex)}
		<ChemicalProperty chemicalProperty={property} />
	{/each}
</div>

<style>
	.c-periodic-element-property-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
		gap: 0.5rem;
	}
</style>
