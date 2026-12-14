import PostCampaignAnalysis from '$stylist/media-planning/component/organism/post-campaign-analysis/index.svelte';
import type { RecipePostCampaignAnalysis } from '$stylist/media-planning/interface/recipe/post-campaign-analysis';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Post-campaign analysis on ScaleLayout. */
export default {
	component: PostCampaignAnalysis,
	title: 'PostCampaignAnalysis',
	description: 'Post-campaign analysis on ScaleLayout. Fact against plan for every KPI.',
	args: {
		items: [
			{
				id: 'reach',
				label: 'Reach, thousand',
				value: 820,
				max: 1000
			},
			{
				id: 'clicks',
				label: 'Clicks',
				value: 21000,
				max: 20000
			},
			{
				id: 'leads',
				label: 'Leads',
				value: 380,
				max: 500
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
} satisfies ContractStory<RecipePostCampaignAnalysis>;
