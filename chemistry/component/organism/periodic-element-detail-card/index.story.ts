import StoryComponent from '$stylist/chemistry/component/organism/periodic-element-detail-card/index.svelte';
import type { RecipePeriodicElementDetailCard } from '$stylist/chemistry/interface/recipe/periodic-element-detail-card';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'Organisms / Chemistry / Periodic Element Detail Card',
	description: 'A large detail card for the selected chemical element.',
	args: {}
} satisfies ContractStory<RecipePeriodicElementDetailCard>;
