import StoryComponent from '$stylist/chemistry/component/molecule/absorption-spectrum-band/index.svelte';
import type { RecipeAbsorptionSpectrumBand } from '$stylist/chemistry/interface/recipe/absorption-spectrum-band';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'AbsorptionSpectrumBand',
	description: 'Interactive example of absorption-spectrum-band.',
	args: {
		lines: [
			{ wavelength: 656.3, intensity: 0.9, label: 'H-alpha' },
			{ wavelength: 486.1, intensity: 0.65, label: 'H-beta' }
		]
	}
} satisfies ContractStory<RecipeAbsorptionSpectrumBand>;
