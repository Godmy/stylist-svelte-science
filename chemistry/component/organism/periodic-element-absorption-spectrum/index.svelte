<script lang="ts">
	import type { RecipePeriodicElementAbsorptionSpectrum } from '$stylist/chemistry/interface/recipe/periodic-element-absorption-spectrum';

	import PeriodicElementSummary from '$stylist/chemistry/component/molecule/periodic-element-summary/index.svelte';
	import AbsorptionSpectrumBand from '$stylist/chemistry/component/molecule/absorption-spectrum-band/index.svelte';

	import createPeriodicElementAbsorptionSpectrumComponentState from '$stylist/chemistry/component/organism/periodic-element-absorption-spectrum/state.svelte';

	let props: RecipePeriodicElementAbsorptionSpectrum = $props();

	const state = createPeriodicElementAbsorptionSpectrumComponentState(() => props);
</script>

<section {...state.restProps} class="c-periodic-element-absorption-spectrum {props.class ?? ''}">
	<header class="c-periodic-element-absorption-spectrum__header">
		<div>
			<p class="c-periodic-element-absorption-spectrum__eyebrow">{state.t('eyebrow')}</p>
			<h2 class="c-periodic-element-absorption-spectrum__title">{state.t('title')}</h2>
		</div>

		<PeriodicElementSummary element={state.element} />
	</header>

	<AbsorptionSpectrumBand
		lines={state.lines}
		minWavelength={state.minWavelength}
		maxWavelength={state.maxWavelength}
	/>

	<div class="c-periodic-element-absorption-spectrum__lines">
		{#each state.lines as line, lineIndex (lineIndex)}
			<span>{state.t('line', { label: line.label, value: line.wavelength })}</span>
		{/each}
	</div>
</section>

<style>
	.c-periodic-element-absorption-spectrum {
		display: grid;
		gap: 0.75rem;
		color: var(--color-text-primary);
	}

	.c-periodic-element-absorption-spectrum__header {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 1rem;
	}

	.c-periodic-element-absorption-spectrum__eyebrow,
	.c-periodic-element-absorption-spectrum__title {
		margin: 0;
	}

	.c-periodic-element-absorption-spectrum__eyebrow {
		color: var(--color-text-secondary);
		font-family: var(--font-mono, monospace);
		font-size: 0.72rem;
		text-transform: uppercase;
	}

	.c-periodic-element-absorption-spectrum__title {
		font-size: 1.1rem;
		font-weight: 650;
	}

	.c-periodic-element-absorption-spectrum__lines {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.c-periodic-element-absorption-spectrum__lines span {
		padding: 0.22rem 0.45rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 999px;
		color: var(--color-text-secondary);
		font-family: var(--font-mono, monospace);
		font-size: 0.68rem;
	}

	@media (max-width: 720px) {
		.c-periodic-element-absorption-spectrum__header {
			align-items: stretch;
			flex-direction: column;
		}
	}
</style>
