import StoryComponent from '$stylist/chemistry/component/molecule/periodic-element-property-grid/index.svelte';
import type { RecipePeriodicElementPropertyGrid } from '$stylist/chemistry/interface/recipe/periodic-element-property-grid';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'PeriodicElementPropertyGrid',
	description: 'Interactive example of periodic-element-property-grid.',
	args: {
		properties: [
			{ label: 'Atomic number', value: 1 },
			{ label: 'Atomic mass', value: '1.008' }
		]
	}
} satisfies ContractStory<RecipePeriodicElementPropertyGrid>;
