import ValueLadder from '$stylist/sales-funnels/component/organism/value-ladder/index.svelte';
import type { RecipeValueLadder } from '$stylist/sales-funnels/interface/recipe/value-ladder';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Value ladder on PyramidLayout. */
export default {
	component: ValueLadder,
	title: 'ValueLadder',
	description: 'Value ladder on PyramidLayout. Each step delivers more value at a higher price.',
	args: {
		entries: {
			bait: ['Bait: example'],
			frontend: ['Front end: example'],
			middle: ['Middle: example']
		},
		values: {
			bait: '10000',
			frontend: '4000',
			middle: '1600',
			backend: '640',
			continuity: '256'
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				bait: ['']
			}
		},
		values: {
			type: 'json',
			label: 'Values',
			description: 'Metric by zone.',
			example: {
				bait: ''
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
} satisfies ContractStory<RecipeValueLadder>;
