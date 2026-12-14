<script lang="ts">
	// Render of index.story.ts: preserves the example's snippets, callbacks or coordinated state.
	let args: RecipeHero & {
		title?: string;
		subtitle?: string;
		backgroundVariant?: string | number;
		height?: string | number;
	} = $props();
	import type { RecipeHero } from '$stylist/marketing/interface/recipe/hero';

	import Hero from '$stylist/marketing/component/molecule/hero/index.svelte';

	const stats = [
		{ label: 'Projects', value: 124 },
		{ label: 'Teams', value: 36 },
		{ label: 'Deploys/week', value: 290 }
	];

	const values = $derived({
		subtitle: 'Design, build, and deploy with a unified workflow.',
		backgroundVariant: 'gradient',
		height: 'screen',
		...args
	});
</script>

{#snippet preview()}
	<Hero
		{...args}
		{...{
			title: values.title,
			subtitle: values.subtitle,
			backgroundVariant: values.backgroundVariant,
			height: values.height,
			backgroundImage: '',
			stats,
			primaryCTA: { label: 'Get started', onClick: () => {} },
			secondaryCTA: { label: 'View docs', onClick: () => {} },
			children: undefined
		} as any}
	/>
{/snippet}
{@render preview()}
