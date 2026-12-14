import BcgMatrix from '$stylist/marketing/component/organism/bcg-matrix/index.svelte';
import type { RecipeBcgMatrix } from '$stylist/marketing/interface/recipe/bcg-matrix';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** BCG on MatrixLayout: products are classified into quadrants by share and growth. */
export default {
	component: BcgMatrix,
	title: 'BcgMatrix',
	description: 'BCG on MatrixLayout: products are classified into quadrants by share and growth.',
	args: {
		products: [
			{
				name: 'Tea Classic',
				share: 1.6,
				growth: 3
			},
			{
				name: 'Matcha',
				share: 1.2,
				growth: 18
			},
			{
				name: 'Herbal mix',
				share: 0.4,
				growth: 14
			},
			{
				name: 'Gift box',
				share: 0.3,
				growth: 2
			}
		],
		shareThreshold: 1,
		growthThreshold: 10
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
		products: {
			type: 'json',
			label: 'Products',
			example: [
				{
					name: '',
					share: 1,
					growth: 10
				}
			]
		},
		shareThreshold: {
			type: 'number',
			label: 'Share threshold',
			step: 0.1
		},
		growthThreshold: {
			type: 'number',
			label: 'Growth threshold, %'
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
		'Strict growth': {
			growthThreshold: 15
		}
	}
} satisfies ContractStory<RecipeBcgMatrix>;
