import StoryBrand from '$stylist/storytelling/component/organism/story-brand/index.svelte';
import type { RecipeStoryBrand } from '$stylist/storytelling/interface/recipe/story-brand';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** StoryBrand on FlowLayout. */
export default {
	component: StoryBrand,
	title: 'StoryBrand',
	description: 'StoryBrand on FlowLayout. The customer is the hero, the brand is the guide.',
	args: {
		entries: {
			character: ['A character: example'],
			problem: ['Has a problem: example'],
			guide: ['Meets a guide: example'],
			plan: ['Who gives a plan: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				character: ['']
			}
		},
		title: {
			type: 'text',
			label: 'Title',
			description: 'Overrides the framework name.'
		},
		description: {
			type: 'text',
			label: 'Description',
			description: 'Overrides the framework note.'
		},
		class: {
			type: 'text',
			label: 'Class',
			description: 'Extra classes on the section.'
		}
	},
	presets: {
		Empty: {
			entries: {}
		}
	}
} satisfies ContractStory<RecipeStoryBrand>;
