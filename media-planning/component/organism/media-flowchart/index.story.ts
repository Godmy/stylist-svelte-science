import MediaFlowchart from '$stylist/media-planning/component/organism/media-flowchart/index.svelte';
import type { RecipeMediaFlowchart } from '$stylist/media-planning/interface/recipe/media-flowchart';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Media flowchart on TimelineLayout. */
export default {
	component: MediaFlowchart,
	title: 'MediaFlowchart',
	description: 'Media flowchart on TimelineLayout. Channels and flights on a timeline.',
	args: {
		items: [
			{
				id: 'a',
				title: 'Launch article',
				start: '2027-03-01',
				end: '2027-03-07',
				lane: 'Blog'
			},
			{
				id: 'b',
				title: 'Video series',
				start: '2027-03-05',
				end: '2027-03-25',
				lane: 'Video'
			},
			{
				id: 'c',
				title: 'Newsletter',
				start: '2027-03-20',
				lane: 'Email',
				tone: 'accent'
			}
		]
	},
	controls: {
		items: {
			type: 'json',
			label: 'Items',
			description: 'Dated items.',
			example: [
				{
					id: '',
					title: '',
					start: '2027-01-01'
				}
			]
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
			items: []
		}
	}
} satisfies ContractStory<RecipeMediaFlowchart>;
