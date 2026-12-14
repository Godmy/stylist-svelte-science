import MarketingMix7p from '$stylist/marketing/component/organism/marketing-mix-7p/index.svelte';
import type { RecipeMarketingMix7p } from '$stylist/marketing/interface/recipe/marketing-mix-7p';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** 7P on a RadialLayout polygon around the service. */
export default {
	component: MarketingMix7p,
	title: 'MarketingMix7p',
	description: '7P on a RadialLayout polygon around the service.',
	args: {
		offer: 'Yoga studio',
		entries: {
			product: ['Group classes'],
			price: ['Pass of 8 classes'],
			people: ['Certified teachers'],
			process: ['Online booking'],
			physicalEvidence: ['Quiet hall with mats']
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
			label: 'Service'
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
} satisfies ContractStory<RecipeMarketingMix7p>;
