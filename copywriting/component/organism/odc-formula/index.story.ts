import OdcFormula from '$stylist/copywriting/component/organism/odc-formula/index.svelte';
import type { RecipeOdcFormula } from '$stylist/copywriting/interface/recipe/odc-formula';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** ODC formula on StructuredTextEditor. */
export default {
	component: OdcFormula,
	title: 'OdcFormula',
	description: 'ODC formula on StructuredTextEditor. Offer, deadline, call to action.',
	args: {
		values: {
			offer: 'Offer: example text'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				offer: ''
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
} satisfies ContractStory<RecipeOdcFormula>;
