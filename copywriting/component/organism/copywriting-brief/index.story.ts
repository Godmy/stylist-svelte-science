import CopywritingBrief from '$stylist/copywriting/component/organism/copywriting-brief/index.svelte';
import type { RecipeCopywritingBrief } from '$stylist/copywriting/interface/recipe/copywriting-brief';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Copywriting brief on StructuredTextEditor. */
export default {
	component: CopywritingBrief,
	title: 'CopywritingBrief',
	description:
		'Copywriting brief on StructuredTextEditor. Everything a writer needs before the first line.',
	args: {
		values: {
			product: 'Product: example text'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				product: ''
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
} satisfies ContractStory<RecipeCopywritingBrief>;
