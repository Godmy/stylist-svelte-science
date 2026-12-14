import ContentCalendar from '$stylist/content-management/component/organism/content-calendar/index.svelte';
import type { RecipeContentCalendar } from '$stylist/content-management/interface/recipe/content-calendar';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Content calendar on TimelineLayout. */
export default {
	component: ContentCalendar,
	title: 'ContentCalendar',
	description: 'Content calendar on TimelineLayout. Publications grouped by month.',
	args: {
		items: [
			{
				id: 'a',
				title: 'Case study',
				start: '2027-03-03'
			},
			{
				id: 'b',
				title: 'Spring digest',
				start: '2027-03-21',
				tone: 'accent'
			},
			{
				id: 'c',
				title: 'Interview',
				start: '2027-04-08'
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
} satisfies ContractStory<RecipeContentCalendar>;
