<script lang="ts">
	// Render of index.story.ts: preserves the example's snippets, callbacks or coordinated state.
	let args: RecipePeriodicElementAbsorptionSpectrum = $props();
	import type { RecipePeriodicElementAbsorptionSpectrum } from '$stylist/chemistry/interface/recipe/periodic-element-absorption-spectrum';

	import { PERIODIC_ELEMENTS } from '$stylist/chemistry/const/array/periodic-elements';
	import PeriodicElementAbsorptionSpectrum from '$stylist/chemistry/component/organism/periodic-element-absorption-spectrum/index.svelte';

	const element = PERIODIC_ELEMENTS.find((item) => item.symbol === 'Na');
</script>

{#snippet preview()}
	<PeriodicElementAbsorptionSpectrum {...args} {element} />
{/snippet}
{@render preview()}
