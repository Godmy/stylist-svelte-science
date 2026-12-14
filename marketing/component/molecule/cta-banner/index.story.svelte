<script lang="ts">
	// Render of index.story.ts: preserves the example's snippets, callbacks or coordinated state.
	let args: RecipeCtaBanner & { title?: string; backgroundVariant?: string | number } = $props();
	import type { RecipeCtaBanner } from '$stylist/marketing/interface/recipe/cta-banner';

	import CTABanner from '$stylist/marketing/component/molecule/cta-banner/index.svelte';

	let clicks = $state(0);
	let lastButton = $state('none');

	function createButtons() {
		return [
			{
				label: 'Get started',
				variant: 'primary' as const,
				onClick: () => {
					clicks += 1;
					lastButton = 'Get started';
				}
			},
			{
				label: 'View docs',
				variant: 'outline' as const,
				onClick: () => {
					clicks += 1;
					lastButton = 'View docs';
				}
			}
		];
	}

	const values = $derived<typeof args>({
		backgroundVariant: 'gradient',
		...args
	});
</script>

{#snippet preview()}
	<div class="_c1">
		<CTABanner
			{...values}
			title={values.title}
			description="Install the library and ship production-ready UI blocks."
			buttons={createButtons()}
			backgroundVariant={values.backgroundVariant}
			backgroundImage="https://placehold.co/1200x320"
		/>
		<p class="_c2">
			Clicks: {clicks} | Last: {lastButton}
		</p>
	</div>
{/snippet}
{@render preview()}

<style>
	._c1 {
		border-radius: 0.75rem;
		background-color: var(--color-background-secondary);
		padding: 1rem;
	}
	._c1 > * + * {
		margin-top: 0.75rem;
	}
	._c2 {
		font-size: 0.875rem;
		line-height: 1.25rem;
		color: var(--color-text-secondary);
	}
</style>
