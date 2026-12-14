import SwotAnalysis from '$stylist/marketing/component/organism/swot-analysis/index.svelte';
import type { RecipeSwotAnalysis } from '$stylist/marketing/interface/recipe/swot-analysis';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** SWOT on MatrixLayout: internal/external rows, helpful/harmful columns, tones by zone. */
export default {
	component: SwotAnalysis,
	title: 'SwotAnalysis',
	description:
		'SWOT on MatrixLayout: internal/external rows, helpful/harmful columns, tones by zone.',
	args: {
		entries: {
			strengths: ['Loyal community', 'Own production'],
			weaknesses: ['Small sales team'],
			opportunities: ['Export to neighbouring markets'],
			threats: ['Cheaper imports']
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
} satisfies ContractStory<RecipeSwotAnalysis>;
