import SamModel from '$stylist/education/component/organism/sam-model/index.svelte';
import type { RecipeSamModel } from '$stylist/education/interface/recipe/sam-model';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** SAM model on FlowLayout. */
export default {
	component: SamModel,
	title: 'SamModel',
	description:
		'SAM model on FlowLayout. Successive approximation: short iterations instead of one long pass.',
	args: {
		entries: {
			preparation: ['Preparation: example'],
			iterativeDesign: ['Iterative design: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				preparation: ['']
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
} satisfies ContractStory<RecipeSamModel>;
