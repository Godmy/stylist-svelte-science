import BrandArchetypes from '$stylist/brand-management/component/organism/brand-archetypes/index.svelte';
import type { RecipeBrandArchetypes } from '$stylist/brand-management/interface/recipe/brand-archetypes';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Brand archetypes on MatrixLayout. */
export default {
	component: BrandArchetypes,
	title: 'BrandArchetypes',
	description:
		'Brand archetypes on MatrixLayout. Twelve archetypes grouped by the motivation they serve; highlight the chosen ones.',
	args: {
		entries: {
			innocent: ['Innocent: example'],
			explorer: ['Explorer: example'],
			sage: ['Sage: example'],
			hero: ['Hero: example'],
			outlaw: ['Outlaw: example'],
			magician: ['Magician: example']
		},
		selected: ['innocent']
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				innocent: ['']
			}
		},
		selected: {
			type: 'json',
			label: 'Selected',
			description: 'Highlighted zones.',
			example: ['innocent']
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
		},
		'Two selected': {
			selected: ['innocent', 'ruler']
		}
	}
} satisfies ContractStory<RecipeBrandArchetypes>;
