<script lang="ts">
	// Render of index.story.ts: preserves the example's snippets, callbacks or coordinated state.
	let args: RecipePeriodicElementDetailCard = $props();
	import type { RecipePeriodicElementDetailCard } from '$stylist/chemistry/interface/recipe/periodic-element-detail-card';

	import { PERIODIC_ELEMENTS } from '$stylist/chemistry/const/array/periodic-elements';
	import PeriodicElementDetailCard from '$stylist/chemistry/component/organism/periodic-element-detail-card/index.svelte';

	const element = PERIODIC_ELEMENTS.find((item) => item.symbol === 'Fe');
</script>

{#snippet preview()}
	<PeriodicElementDetailCard {...args} {element} />
{/snippet}
{@render preview()}
