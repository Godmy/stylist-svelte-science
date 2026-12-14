import StpSegmentation from '$stylist/marketing/component/organism/stp-segmentation/index.svelte';
import type { RecipeStpSegmentation } from '$stylist/marketing/interface/recipe/stp-segmentation';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** STP on FlowLayout: a row of steps that becomes a column on narrow screens. */
export default {
	component: StpSegmentation,
	title: 'StpSegmentation',
	description: 'STP on FlowLayout: a row of steps that becomes a column on narrow screens.',
	args: {
		entries: {
			segmentation: ['Office workers', 'Students', 'Gift buyers'],
			targeting: ['Office workers 25–40'],
			positioning: ['Calm energy for a busy day']
		},
		direction: 'row'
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
		direction: {
			type: 'select',
			label: 'Direction',
			options: ['row', 'column']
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
		Column: {
			direction: 'column'
		}
	}
} satisfies ContractStory<RecipeStpSegmentation>;
