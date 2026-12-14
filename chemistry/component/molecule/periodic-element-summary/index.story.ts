import StoryComponent from '$stylist/chemistry/component/molecule/periodic-element-summary/index.svelte';
import type { RecipePeriodicElementSummary } from '$stylist/chemistry/interface/recipe/periodic-element-summary';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'PeriodicElementSummary',
	description: 'Interactive example of periodic-element-summary.',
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
} satisfies ContractStory<RecipePeriodicElementSummary>;
