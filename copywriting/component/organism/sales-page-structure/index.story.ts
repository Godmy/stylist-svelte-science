import SalesPageStructure from '$stylist/copywriting/component/organism/sales-page-structure/index.svelte';
import type { RecipeSalesPageStructure } from '$stylist/copywriting/interface/recipe/sales-page-structure';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Sales page structure on FlowLayout. */
export default {
	component: SalesPageStructure,
	title: 'SalesPageStructure',
	description: 'Sales page structure on FlowLayout. Blocks of a long sales page in reading order.',
	args: {
		entries: {
			headline: ['Headline: example'],
			lead: ['Lead: example'],
			problem: ['Problem: example'],
			solution: ['Solution: example'],
			benefits: ['Benefits: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				headline: ['']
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
} satisfies ContractStory<RecipeSalesPageStructure>;
