import UniqueSellingProposition from '$stylist/copywriting/component/organism/unique-selling-proposition/index.svelte';
import type { RecipeUniqueSellingProposition } from '$stylist/copywriting/interface/recipe/unique-selling-proposition';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Unique selling proposition on StructuredTextEditor. */
export default {
	component: UniqueSellingProposition,
	title: 'UniqueSellingProposition',
	description:
		'Unique selling proposition on StructuredTextEditor. One promise competitors cannot or do not make.',
	args: {
		values: {
			audience: 'Audience: example text'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				audience: ''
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
} satisfies ContractStory<RecipeUniqueSellingProposition>;
