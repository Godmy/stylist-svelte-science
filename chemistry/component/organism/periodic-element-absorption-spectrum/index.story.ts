import StoryComponent from '$stylist/chemistry/component/organism/periodic-element-absorption-spectrum/index.svelte';
import type { RecipePeriodicElementAbsorptionSpectrum } from '$stylist/chemistry/interface/recipe/periodic-element-absorption-spectrum';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'Organisms / Chemistry / Periodic Element Absorption Spectrum',
	description: 'Visible absorption spectral lines for a selected chemical element.',
	args: {}
} satisfies ContractStory<RecipePeriodicElementAbsorptionSpectrum>;
