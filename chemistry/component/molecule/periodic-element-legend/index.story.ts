import StoryComponent from '$stylist/chemistry/component/molecule/periodic-element-legend/index.svelte';
import type { RecipePeriodicElementLegend } from '$stylist/chemistry/interface/recipe/periodic-element-legend';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'PeriodicElementLegend',
	description: 'Interactive example of periodic-element-legend.',
	args: { categories: ['Nonmetal', 'Noble gas', 'Alkali metal'] }
} satisfies ContractStory<RecipePeriodicElementLegend>;
