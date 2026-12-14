import GadBrandCode from '$stylist/brand-management/component/organism/gad-brand-code/index.svelte';
import type { RecipeGadBrandCode } from '$stylist/brand-management/interface/recipe/gad-brand-code';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Brand code (Thomas Gad) on RadialLayout. */
export default {
	component: GadBrandCode,
	title: 'GadBrandCode',
	description:
		'Brand code (Thomas Gad) on RadialLayout. Six elements that define the brand from the inside.',
	args: {
		entries: {
			product: ['Product: example'],
			positioning: ['Positioning: example'],
			style: ['Style: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				product: ['']
			}
		},
		subject: {
			type: 'text',
			label: 'Subject',
			description: 'Title of the centre.'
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
		'Named subject': {
			subject: 'Northwind Tea'
		}
	}
} satisfies ContractStory<RecipeGadBrandCode>;
