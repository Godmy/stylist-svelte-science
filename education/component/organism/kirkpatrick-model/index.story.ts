import KirkpatrickModel from '$stylist/education/component/organism/kirkpatrick-model/index.svelte';
import type { RecipeKirkpatrickModel } from '$stylist/education/interface/recipe/kirkpatrick-model';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Kirkpatrick model on PyramidLayout. */
export default {
	component: KirkpatrickModel,
	title: 'KirkpatrickModel',
	description:
		'Kirkpatrick model on PyramidLayout. Four levels of training evaluation, results on top.',
	args: {
		entries: {
			results: ['Results: example'],
			behavior: ['Behavior: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				results: ['']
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
} satisfies ContractStory<RecipeKirkpatrickModel>;
