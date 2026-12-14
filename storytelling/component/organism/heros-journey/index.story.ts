import HerosJourney from '$stylist/storytelling/component/organism/heros-journey/index.svelte';
import type { RecipeHerosJourney } from '$stylist/storytelling/interface/recipe/heros-journey';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Hero’s journey on RadialLayout. */
export default {
	component: HerosJourney,
	title: 'HerosJourney',
	description: 'Hero’s journey on RadialLayout. Twelve stages of the monomyth, clockwise.',
	args: {
		entries: {
			ordinaryWorld: ['Ordinary world: example'],
			callToAdventure: ['Call to adventure: example'],
			refusal: ['Refusal of the call: example'],
			mentor: ['Meeting the mentor: example'],
			threshold: ['Crossing the threshold: example'],
			tests: ['Tests, allies, enemies: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				ordinaryWorld: ['']
			}
		},
		subject: {
			type: 'text',
			label: 'Subject',
			description: 'Title of the centre.'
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
		},
		'Named subject': {
			subject: 'Northwind Tea'
		}
	}
} satisfies ContractStory<RecipeHerosJourney>;
