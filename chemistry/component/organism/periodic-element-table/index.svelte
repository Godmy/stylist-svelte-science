<script lang="ts">
	import type { RecipePeriodicElementTable } from '$stylist/chemistry/interface/recipe/periodic-element-table';

	import PeriodicElement from '$stylist/chemistry/component/atom/periodic-element/index.svelte';
	import PeriodicElementLegend from '$stylist/chemistry/component/molecule/periodic-element-legend/index.svelte';
	import PeriodicElementSummary from '$stylist/chemistry/component/molecule/periodic-element-summary/index.svelte';

	import createPeriodicElementTableComponentState from '$stylist/chemistry/component/organism/periodic-element-table/state.svelte';

	let props: RecipePeriodicElementTable = $props();

	const state = createPeriodicElementTableComponentState(() => props);
</script>

<div {...state.restProps} class="c-periodic-element-table {state.className}">
	<div class="c-periodic-element-table__header">
		<div>
			<p class="c-periodic-element-table__eyebrow">{state.t('eyebrow')}</p>
			<h2 class="c-periodic-element-table__title">{state.t('title')}</h2>
		</div>

		<PeriodicElementSummary element={state.selectedElement} />
	</div>

	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<!-- scrollable region (overflow: auto): tabindex=0 is the WAI-ARIA pattern for keyboard scroll access -->
	<div
		class="c-periodic-element-table__viewport"
		role="region"
		aria-label={state.t('label')}
		tabindex="0"
	>
		<div class="c-periodic-element-table__grid">
			{#each state.elements as element, elementIndex (elementIndex)}
				<PeriodicElement
					{element}
					selected={element.symbol === state.selectedSymbol}
					highlighted={state.selectedCategory === element.category}
					dimmed={state.selectedCategory !== '' && state.selectedCategory !== element.category}
					onSelect={state.selectElement}
				/>
			{/each}
		</div>
	</div>

	<PeriodicElementLegend
		categories={state.categories}
		selectedCategory={state.selectedCategory}
		onCategorySelect={state.selectCategory}
	/>
</div>

<style>
	.c-periodic-element-table {
		display: grid;
		gap: 0.75rem;
		color: var(--color-text-primary);
	}

	.c-periodic-element-table__header {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 1rem;
	}

	.c-periodic-element-table__eyebrow,
	.c-periodic-element-table__title {
		margin: 0;
	}

	.c-periodic-element-table__eyebrow {
		color: var(--color-text-secondary);
		font-family: var(--font-mono, monospace);
		font-size: 0.72rem;
		text-transform: uppercase;
	}

	.c-periodic-element-table__title {
		font-size: 1.1rem;
		font-weight: 650;
	}

	.c-periodic-element-table__viewport {
		overflow: auto;
		padding-bottom: 0.25rem;
	}

	.c-periodic-element-table__grid {
		display: grid;
		grid-template-columns: repeat(18, minmax(3.35rem, 1fr));
		grid-template-rows: repeat(10, 3.8rem);
		gap: 0.25rem;
		min-width: 64rem;
	}

	@media (max-width: 720px) {
		.c-periodic-element-table__header {
			align-items: stretch;
			flex-direction: column;
		}
	}
</style>
