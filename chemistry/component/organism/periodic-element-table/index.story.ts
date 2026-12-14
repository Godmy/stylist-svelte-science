import StoryComponent from '$stylist/chemistry/component/organism/periodic-element-table/index.svelte';
import type { RecipePeriodicElementTable } from '$stylist/chemistry/interface/recipe/periodic-element-table';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'Organisms / Chemistry / Periodic Element Table',
	description: 'An interactive periodic table organism for chemical element exploration.',
	args: {}
} satisfies ContractStory<RecipePeriodicElementTable>;
