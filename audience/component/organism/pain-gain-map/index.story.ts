import PainGainMap from '$stylist/audience/component/organism/pain-gain-map/index.svelte';
import type { RecipePainGainMap } from '$stylist/audience/interface/recipe/pain-gain-map';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Pain and gain map by segment on CardsLayout. */
export default {
	component: PainGainMap,
	title: 'PainGainMap',
	description:
		'Pain and gain map by segment on CardsLayout. For each segment: jobs, pains, gains, objections and buying triggers side by side.',
	args: {
		segments: [
			{
				id: 'founders',
				title: 'Small business owners',
				jobs: ['Get the first clients'],
				pains: ['No time for marketing'],
				gains: ['Predictable leads'],
				objections: ['Too expensive'],
				triggers: ['A slow month']
			},
			{
				id: 'marketers',
				title: 'In-house marketers',
				jobs: ['Report results to the CEO'],
				pains: ['Data spread across tools'],
				gains: ['One dashboard'],
				objections: ['Another tool to learn'],
				triggers: ['Quarterly planning']
			}
		]
	},
	controls: {
		segments: {
			type: 'json',
			label: 'Segments',
			description: 'Items as cards.',
			example: [
				{
					id: '',
					title: ''
				}
			]
		},
		columns: {
			type: 'number',
			label: 'Columns',
			description: 'Columns at the widest breakpoint.'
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
		'One column': {
			columns: 1
		},
		Empty: {
			segments: []
		}
	}
} satisfies ContractStory<RecipePainGainMap>;
