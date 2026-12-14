import ProductLaunchFormula from '$stylist/sales-funnels/component/organism/product-launch-formula/index.svelte';
import type { RecipeProductLaunchFormula } from '$stylist/sales-funnels/interface/recipe/product-launch-formula';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Product launch formula on FlowLayout. */
export default {
	component: ProductLaunchFormula,
	title: 'ProductLaunchFormula',
	description:
		'Product launch formula on FlowLayout. Pre-prelaunch, three prelaunch contents, open and close cart.',
	args: {
		entries: {
			prePrelaunch: ['Pre-prelaunch: example'],
			opportunity: ['Prelaunch 1: opportunity: example'],
			transformation: ['Prelaunch 2: transformation: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				prePrelaunch: ['']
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
} satisfies ContractStory<RecipeProductLaunchFormula>;
