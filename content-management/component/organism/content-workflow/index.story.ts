import ContentWorkflow from '$stylist/content-management/component/organism/content-workflow/index.svelte';
import type { RecipeContentWorkflow } from '$stylist/content-management/interface/recipe/content-workflow';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Content workflow on TimelineLayout. */
export default {
	component: ContentWorkflow,
	title: 'ContentWorkflow',
	description: 'Content workflow on TimelineLayout. Pieces of content by production stage.',
	args: {
		items: [
			{
				id: 'a',
				title: 'Pricing guide',
				start: '2027-03-01',
				lane: 'Draft'
			},
			{
				id: 'b',
				title: 'Customer story',
				start: '2027-03-02',
				lane: 'Review'
			},
			{
				id: 'c',
				title: 'Release notes',
				start: '2027-03-03',
				lane: 'Published',
				tone: 'positive'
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
		lanes: {
			type: 'json',
			label: 'Lanes',
			description: 'Column names.',
			example: ['']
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
} satisfies ContractStory<RecipeContentWorkflow>;
