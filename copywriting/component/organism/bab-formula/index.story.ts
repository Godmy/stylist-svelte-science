import BabFormula from '$stylist/copywriting/component/organism/bab-formula/index.svelte';
import type { RecipeBabFormula } from '$stylist/copywriting/interface/recipe/bab-formula';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** BAB formula on StructuredTextEditor. */
export default {
	component: BabFormula,
	title: 'BabFormula',
	description: 'BAB formula on StructuredTextEditor. Before, after, bridge.',
	args: {
		values: {
			before: 'Before: example text'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				before: ''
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
			values: {}
		}
	}
} satisfies ContractStory<RecipeBabFormula>;
