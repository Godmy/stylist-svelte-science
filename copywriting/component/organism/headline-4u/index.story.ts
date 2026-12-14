import Headline4u from '$stylist/copywriting/component/organism/headline-4u/index.svelte';
import type { RecipeHeadline4u } from '$stylist/copywriting/interface/recipe/headline-4u';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** 4U headline test on ScaleLayout. */
export default {
	component: Headline4u,
	title: 'Headline4u',
	description: '4U headline test on ScaleLayout. Rate the headline from 1 to 4 on each U.',
	args: {
		scores: {
			useful: 2,
			unique: 4,
			ultraSpecific: 2,
			urgent: 4
		},
		subject: 'Checkout page'
	},
	controls: {
		scores: {
			type: 'json',
			label: 'Scores',
			description: 'Criterion → 0…4.',
			example: {
				useful: 4
			}
		},
		subject: {
			type: 'text',
			label: 'Subject',
			description: 'What is rated.'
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
		Unrated: {
			scores: {}
		}
	}
} satisfies ContractStory<RecipeHeadline4u>;
