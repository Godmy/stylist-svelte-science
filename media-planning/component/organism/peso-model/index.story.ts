import PesoModel from '$stylist/media-planning/component/organism/peso-model/index.svelte';
import type { RecipePesoModel } from '$stylist/media-planning/interface/recipe/peso-model';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** PESO model on MatrixLayout. */
export default {
	component: PesoModel,
	title: 'PesoModel',
	description: 'PESO model on MatrixLayout. Paid, earned, shared and owned media.',
	args: {
		entries: {
			paid: ['Paid: example'],
			earned: ['Earned: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				paid: ['']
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
} satisfies ContractStory<RecipePesoModel>;
