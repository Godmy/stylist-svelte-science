import StoryComponent from '$stylist/chemistry/component/atom/periodic-element/index.svelte';
import type { RecipePeriodicElement } from '$stylist/chemistry/interface/recipe/periodic-element';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'PeriodicElement',
	description: 'Interactive example of periodic-element.',
	args: {
		element: {
			atomicNumber: 1,
			symbol: 'H',
			name: 'Hydrogen',
			atomicMass: '1.008',
			category: 'Nonmetal',
			group: 1,
			period: 1,
			state: 'gas'
		}
	}
} satisfies ContractStory<RecipePeriodicElement>;
