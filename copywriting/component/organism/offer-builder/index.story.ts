import OfferBuilder from '$stylist/copywriting/component/organism/offer-builder/index.svelte';
import type { RecipeOfferBuilder } from '$stylist/copywriting/interface/recipe/offer-builder';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Offer builder on MatrixLayout. */
export default {
	component: OfferBuilder,
	title: 'OfferBuilder',
	description: 'Offer builder on MatrixLayout. Parts of an offer that is hard to refuse.',
	args: {
		entries: {
			product: ['Product: example'],
			price: ['Price: example'],
			bonuses: ['Bonuses: example']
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
} satisfies ContractStory<RecipeOfferBuilder>;
