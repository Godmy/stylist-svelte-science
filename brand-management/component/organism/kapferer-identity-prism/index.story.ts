import KapfererIdentityPrism from '$stylist/brand-management/component/organism/kapferer-identity-prism/index.svelte';
import type { RecipeKapfererIdentityPrism } from '$stylist/brand-management/interface/recipe/kapferer-identity-prism';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Kapferer brand identity prism on RadialLayout. */
export default {
	component: KapfererIdentityPrism,
	title: 'KapfererIdentityPrism',
	description:
		'Kapferer brand identity prism on RadialLayout. Six facets between the sender and the receiver of the brand.',
	args: {
		entries: {
			physique: ['Physique: example'],
			personality: ['Personality: example'],
			culture: ['Culture: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				physique: ['']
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
} satisfies ContractStory<RecipeKapfererIdentityPrism>;
