import ContentPlan from '$stylist/content-management/component/organism/content-plan/index.svelte';
import type { RecipeContentPlan } from '$stylist/content-management/interface/recipe/content-plan';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Content plan on TimelineLayout. */
export default {
	component: ContentPlan,
	title: 'ContentPlan',
	description: 'Content plan on TimelineLayout. Pieces of content on a timeline.',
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
} satisfies ContractStory<RecipeContentPlan>;
