import MediaMix from '$stylist/media-planning/component/organism/media-mix/index.svelte';
import type { RecipeMediaMix } from '$stylist/media-planning/interface/recipe/media-mix';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Media mix on ScaleLayout. */
export default {
	component: MediaMix,
	title: 'MediaMix',
	description: 'Media mix on ScaleLayout. Share of the budget by channel, in percent.',
	args: {
		items: [
			{
				id: 'tv',
				label: 'TV',
				value: 40
			},
			{
				id: 'search',
				label: 'Search',
				value: 25
			},
			{
				id: 'social',
				label: 'Social',
				value: 20
			},
			{
				id: 'ooh',
				label: 'Outdoor',
				value: 15
			}
		]
	},
	controls: {
		items: {
			type: 'json',
			label: 'Items',
			description: 'Rated items.',
			example: [
				{
					id: '',
					label: '',
					value: 0
				}
			]
		},
		max: {
			type: 'number',
			label: 'Max',
			description: 'Top of the scale.'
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
} satisfies ContractStory<RecipeMediaMix>;
