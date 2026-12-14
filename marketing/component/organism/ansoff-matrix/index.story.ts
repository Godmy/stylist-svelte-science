import AnsoffMatrix from '$stylist/marketing/component/organism/ansoff-matrix/index.svelte';
import type { RecipeAnsoffMatrix } from '$stylist/marketing/interface/recipe/ansoff-matrix';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Ansoff on MatrixLayout: products by columns, markets by rows. */
export default {
	component: AnsoffMatrix,
	title: 'AnsoffMatrix',
	description: 'Ansoff on MatrixLayout: products by columns, markets by rows.',
	args: {
		entries: {
			penetration: ['Loyalty programme'],
			productDevelopment: ['Cold brew line'],
			marketDevelopment: ['B2B offices'],
			diversification: ['Tea cafés']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				zone: ['']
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
} satisfies ContractStory<RecipeAnsoffMatrix>;
