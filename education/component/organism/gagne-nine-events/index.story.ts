import GagneNineEvents from '$stylist/education/component/organism/gagne-nine-events/index.svelte';
import type { RecipeGagneNineEvents } from '$stylist/education/interface/recipe/gagne-nine-events';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Gagné’s nine events of instruction on FlowLayout. */
export default {
	component: GagneNineEvents,
	title: 'GagneNineEvents',
	description:
		'Gagné’s nine events of instruction on FlowLayout. The order of a lesson that helps learning stick.',
	args: {
		entries: {
			gainAttention: ['Gain attention: example'],
			informObjectives: ['Inform objectives: example'],
			recallPrior: ['Stimulate recall: example'],
			presentContent: ['Present content: example'],
			guideLearning: ['Guide learning: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				gainAttention: ['']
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
} satisfies ContractStory<RecipeGagneNineEvents>;
