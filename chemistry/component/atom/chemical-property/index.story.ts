import StoryComponent from '$stylist/chemistry/component/atom/chemical-property/index.svelte';
import type { RecipeChemicalProperty } from '$stylist/chemistry/interface/recipe/chemical-property';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ChemicalProperty',
	description: 'Interactive example of chemical-property.',
	args: { chemicalProperty: { label: 'Atomic number', value: 1 } }
} satisfies ContractStory<RecipeChemicalProperty>;
