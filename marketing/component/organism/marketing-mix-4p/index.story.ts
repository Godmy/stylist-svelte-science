import MarketingMix4p from '$stylist/marketing/component/organism/marketing-mix-4p/index.svelte';
import type { RecipeMarketingMix4p } from '$stylist/marketing/interface/recipe/marketing-mix-4p';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** 4P on a RadialLayout wheel around the offer. */
export default {
	component: MarketingMix4p,
	title: 'MarketingMix4p',
	description: '4P on a RadialLayout wheel around the offer.',
	args: {
		offer: 'Tea subscription',
		entries: {
			product: ['Monthly box of 4 teas'],
			price: ['$19 / month'],
			place: ['Website', 'Telegram bot'],
			promotion: ['Tasting events']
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
		offer: {
			type: 'text',
			label: 'Offer'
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
} satisfies ContractStory<RecipeMarketingMix4p>;
