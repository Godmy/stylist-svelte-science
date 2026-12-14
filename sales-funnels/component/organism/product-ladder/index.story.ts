import ProductLadder from '$stylist/sales-funnels/component/organism/product-ladder/index.svelte';
import type { RecipeProductLadder } from '$stylist/sales-funnels/interface/recipe/product-ladder';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Product ladder on PyramidLayout. */
export default {
	component: ProductLadder,
	title: 'ProductLadder',
	description:
		'Product ladder on PyramidLayout. From a free entry product to the premium offer; fewer buyers at each step.',
	args: {
		entries: {
			leadMagnet: ['Lead magnet: example'],
			tripwire: ['Tripwire: example'],
			core: ['Core product: example']
		},
		values: {
			leadMagnet: '10000',
			tripwire: '4000',
			core: '1600',
			upsell: '640',
			premium: '256'
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				leadMagnet: ['']
			}
		},
		values: {
			type: 'json',
			label: 'Values',
			description: 'Metric by zone.',
			example: {
				leadMagnet: ''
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
		},
		'Without metrics': {
			values: {}
		}
	}
} satisfies ContractStory<RecipeProductLadder>;
