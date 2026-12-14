import NorthStarMetric from '$stylist/analytics/component/organism/north-star-metric/index.svelte';
import type { RecipeNorthStarMetric } from '$stylist/analytics/interface/recipe/north-star-metric';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** North Star metric on RadialLayout. */
export default {
	component: NorthStarMetric,
	title: 'NorthStarMetric',
	description:
		'North Star metric on RadialLayout. One metric of delivered value and the inputs that move it.',
	args: {
		entries: {
			breadth: ['Breadth: example'],
			depth: ['Depth: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				breadth: ['']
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
} satisfies ContractStory<RecipeNorthStarMetric>;
