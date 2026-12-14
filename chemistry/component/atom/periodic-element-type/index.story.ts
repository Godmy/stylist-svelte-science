import StoryComponent from '$stylist/chemistry/component/atom/periodic-element-type/index.svelte';
import type { RecipePeriodicElementType } from '$stylist/chemistry/interface/recipe/periodic-element-type';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'PeriodicElementType',
	description: 'Interactive example of periodic-element-type.',
	args: { category: 'Nonmetal' }
} satisfies ContractStory<RecipePeriodicElementType>;
