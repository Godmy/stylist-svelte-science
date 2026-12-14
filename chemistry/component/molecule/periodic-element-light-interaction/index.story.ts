import { PERIODIC_ELEMENT_LIGHT_INTERACTION } from '$stylist/chemistry/const/record/periodic-element-light-interaction';
import StoryComponent from '$stylist/chemistry/component/molecule/periodic-element-light-interaction/index.svelte';
import type { RecipePeriodicElementLightInteraction } from '$stylist/chemistry/interface/recipe/periodic-element-light-interaction';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'PeriodicElementLightInteraction',
	description: 'Interactive example of periodic-element-light-interaction.',
	args: { interaction: PERIODIC_ELEMENT_LIGHT_INTERACTION.H }
} satisfies ContractStory<RecipePeriodicElementLightInteraction>;
