import AddieModel from '$stylist/education/component/organism/addie-model/index.svelte';
import type { RecipeAddieModel } from '$stylist/education/interface/recipe/addie-model';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** ADDIE model on FlowLayout. */
export default {
	component: AddieModel,
	title: 'AddieModel',
	description: 'ADDIE model on FlowLayout. Five phases of instructional design.',
	args: {
		entries: {
			analysis: ['Analysis: example'],
			design: ['Design: example'],
			development: ['Development: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				analysis: ['']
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
} satisfies ContractStory<RecipeAddieModel>;
