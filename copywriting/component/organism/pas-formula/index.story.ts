import PasFormula from '$stylist/copywriting/component/organism/pas-formula/index.svelte';
import type { RecipePasFormula } from '$stylist/copywriting/interface/recipe/pas-formula';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** PAS formula on StructuredTextEditor. */
export default {
	component: PasFormula,
	title: 'PasFormula',
	description: 'PAS formula on StructuredTextEditor. Problem, agitation, solution.',
	args: {
		values: {
			problem: 'Problem: example text'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				problem: ''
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
} satisfies ContractStory<RecipePasFormula>;
