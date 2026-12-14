<script lang="ts">
	import type { RecipePeriodicElementDetailCard } from '$stylist/chemistry/interface/recipe/periodic-element-detail-card';

	import PeriodicElementSummary from '$stylist/chemistry/component/molecule/periodic-element-summary/index.svelte';
	import PeriodicElementPropertyGrid from '$stylist/chemistry/component/molecule/periodic-element-property-grid/index.svelte';
	import PeriodicElementLightInteraction from '$stylist/chemistry/component/molecule/periodic-element-light-interaction/index.svelte';

	import createPeriodicElementDetailCardComponentState from '$stylist/chemistry/component/organism/periodic-element-detail-card/state.svelte';

	let props: RecipePeriodicElementDetailCard = $props();

	const state = createPeriodicElementDetailCardComponentState(() => props);
</script>

<section
	{...state.restProps}
	class="c-periodic-element-detail-card {props.class ?? ''}"
	style:--periodic-element-detail-accent={state.accent}
>
	<header class="c-periodic-element-detail-card__header">
		<div class="c-periodic-element-detail-card__identity">
			<span class="c-periodic-element-detail-card__number">{state.element.atomicNumber}</span>
			<strong>{state.element.symbol}</strong>
			<div>
				<p>{state.t('eyebrow')}</p>
				<h2>{state.element.name}</h2>
			</div>
		</div>

		<PeriodicElementSummary element={state.element} />
	</header>

	<p class="c-periodic-element-detail-card__description">{state.text(state.detail.description)}</p>

	<PeriodicElementPropertyGrid properties={state.properties} />

	<div class="c-periodic-element-detail-card__uses">
		<h3>{state.t('uses')}</h3>
		<div>
			{#each state.detail.uses as use, useIndex (useIndex)}
				<span>{state.text(use)}</span>
			{/each}
		</div>
	</div>

	<PeriodicElementLightInteraction interaction={state.lightInteraction} />
</section>

<style>
	.c-periodic-element-detail-card {
		display: grid;
		gap: 1rem;
		padding: 1rem;
		border: 1px solid
			color-mix(in srgb, var(--color-border-primary) 70%, var(--periodic-element-detail-accent));
		border-radius: 0.5rem;
		background:
			linear-gradient(
				135deg,
				color-mix(
					in srgb,
					var(--color-background-primary) 84%,
					var(--periodic-element-detail-accent)
				),
				transparent 38%
			),
			var(--color-background-primary);
		color: var(--color-text-primary);
	}

	.c-periodic-element-detail-card__header {
		display: flex;
		align-items: start;
		justify-content: space-between;
		gap: 1rem;
	}

	.c-periodic-element-detail-card__identity {
		display: grid;
		grid-template-columns: auto auto minmax(0, 1fr);
		align-items: center;
		gap: 0.65rem;
		min-width: 0;
	}

	.c-periodic-element-detail-card__identity strong {
		font-size: 3rem;
		line-height: 1;
	}

	.c-periodic-element-detail-card__identity p,
	.c-periodic-element-detail-card__identity h2,
	.c-periodic-element-detail-card__uses h3 {
		margin: 0;
	}

	.c-periodic-element-detail-card__identity p {
		color: var(--color-text-secondary);
		font-family: var(--font-mono, monospace);
		font-size: 0.72rem;
		text-transform: uppercase;
	}

	.c-periodic-element-detail-card__identity h2 {
		font-size: 1.45rem;
		font-weight: 700;
	}

	.c-periodic-element-detail-card__number {
		align-self: start;
		color: var(--color-text-secondary);
		font-family: var(--font-mono, monospace);
		font-size: 0.82rem;
	}

	.c-periodic-element-detail-card__description {
		max-width: 64rem;
		margin: 0;
		color: var(--color-text-secondary);
		font-size: 0.95rem;
		line-height: 1.55;
	}

	.c-periodic-element-detail-card__uses {
		display: grid;
		gap: 0.5rem;
	}

	.c-periodic-element-detail-card__uses h3 {
		font-size: 0.9rem;
		font-weight: 650;
	}

	.c-periodic-element-detail-card__uses div {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.c-periodic-element-detail-card__uses span {
		padding: 0.24rem 0.5rem;
		border: 1px solid
			color-mix(in srgb, var(--color-border-primary) 70%, var(--periodic-element-detail-accent));
		border-radius: 999px;
		background: color-mix(
			in srgb,
			var(--color-background-primary) 88%,
			var(--periodic-element-detail-accent)
		);
		color: var(--color-text-secondary);
		font-size: 0.74rem;
	}

	@media (max-width: 760px) {
		.c-periodic-element-detail-card__header {
			flex-direction: column;
		}

		.c-periodic-element-detail-card__identity {
			grid-template-columns: auto minmax(0, 1fr);
		}

		.c-periodic-element-detail-card__identity strong {
			font-size: 2.35rem;
		}

		.c-periodic-element-detail-card__identity div {
			grid-column: 1 / -1;
		}
	}
</style>
