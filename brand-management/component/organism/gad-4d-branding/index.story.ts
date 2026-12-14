import Gad4dBranding from '$stylist/brand-management/component/organism/gad-4d-branding/index.svelte';
import type { RecipeGad4dBranding } from '$stylist/brand-management/interface/recipe/gad-4d-branding';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** 4D branding (Thomas Gad) on RadialLayout. */
export default {
	component: Gad4dBranding,
	title: 'Gad4dBranding',
	description:
		'4D branding (Thomas Gad) on RadialLayout. The brand in four dimensions of the customer’s mind.',
	args: {
		entries: {
			functional: ['Functional: example'],
			social: ['Social: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				functional: ['']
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
} satisfies ContractStory<RecipeGad4dBranding>;
