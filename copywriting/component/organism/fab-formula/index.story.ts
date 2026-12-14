import FabFormula from '$stylist/copywriting/component/organism/fab-formula/index.svelte';
import type { RecipeFabFormula } from '$stylist/copywriting/interface/recipe/fab-formula';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** FAB formula on StructuredTextEditor. */
export default {
	component: FabFormula,
	title: 'FabFormula',
	description: 'FAB formula on StructuredTextEditor. Features, advantages, benefits.',
	args: {
		values: {
			features: 'Features: example text'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				features: ''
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
} satisfies ContractStory<RecipeFabFormula>;
