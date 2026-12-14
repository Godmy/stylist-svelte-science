import StoryComponent from '$stylist/chemistry/component/atom/spectral-absorption-line/index.svelte';
import type { RecipeSpectralAbsorptionLine } from '$stylist/chemistry/interface/recipe/spectral-absorption-line';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'SpectralAbsorptionLine',
	description: 'Interactive example of spectral-absorption-line.',
	args: { line: { wavelength: 656.3, intensity: 0.9, label: 'H-alpha' } }
} satisfies ContractStory<RecipeSpectralAbsorptionLine>;
