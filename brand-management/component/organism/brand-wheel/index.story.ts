import BrandWheel from '$stylist/brand-management/component/organism/brand-wheel/index.svelte';
import type { RecipeBrandWheel } from '$stylist/brand-management/interface/recipe/brand-wheel';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Brand wheel on RadialLayout. */
export default {
	component: BrandWheel,
	title: 'BrandWheel',
	description: 'Brand wheel on RadialLayout. From tangible attributes to the brand essence.',
	args: {
		entries: {
			attributes: ['Attributes: example'],
			benefits: ['Benefits: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				attributes: ['']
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
} satisfies ContractStory<RecipeBrandWheel>;
