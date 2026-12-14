import ToneOfVoice from '$stylist/brand-management/component/organism/tone-of-voice/index.svelte';
import type { RecipeToneOfVoice } from '$stylist/brand-management/interface/recipe/tone-of-voice';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Tone of voice on ScaleLayout. */
export default {
	component: ToneOfVoice,
	title: 'ToneOfVoice',
	description: 'Tone of voice on ScaleLayout. Four dimensions of tone, each from 1 to 5.',
	args: {
		scores: {
			humor: 2,
			formality: 4,
			respect: 1,
			enthusiasm: 3
		},
		subject: 'Checkout page'
	},
	controls: {
		scores: {
			type: 'json',
			label: 'Scores',
			description: 'Criterion → 0…5.',
			example: {
				humor: 5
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
} satisfies ContractStory<RecipeToneOfVoice>;
