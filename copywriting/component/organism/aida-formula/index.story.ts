import AidaFormula from '$stylist/copywriting/component/organism/aida-formula/index.svelte';
import type { RecipeAidaFormula } from '$stylist/copywriting/interface/recipe/aida-formula';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** AIDA formula on StructuredTextEditor. */
export default {
	component: AidaFormula,
	title: 'AidaFormula',
	description: 'AIDA formula on StructuredTextEditor. Attention, interest, desire, action.',
	args: {
		values: {
			attention: 'Attention: example text'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				attention: ''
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
} satisfies ContractStory<RecipeAidaFormula>;
