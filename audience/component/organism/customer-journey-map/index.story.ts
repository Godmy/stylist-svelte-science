import CustomerJourneyMap from '$stylist/audience/component/organism/customer-journey-map/index.svelte';
import type { RecipeCustomerJourneyMap } from '$stylist/audience/interface/recipe/customer-journey-map';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Customer journey map on MatrixLayout. */
export default {
	component: CustomerJourneyMap,
	title: 'CustomerJourneyMap',
	description:
		'Customer journey map on MatrixLayout. The path of one persona through the stages: what they do, think and feel, where it hurts and what to improve.',
	args: {
		stages: [
			{
				id: 'search',
				title: 'Search',
				mood: 0,
				actions: ['Googles “yoga for back pain”'],
				touchpoints: ['Search ads', 'Blog'],
				thoughts: ['Is it safe for me?'],
				emotions: ['Hope mixed with doubt'],
				pains: ['Too many similar studios'],
				opportunities: ['Article on safe first classes']
			},
			{
				id: 'trial',
				title: 'Trial class',
				mood: -1,
				actions: ['Books a free class'],
				touchpoints: ['Booking form', 'Reception'],
				thoughts: ['Everyone is more flexible than me'],
				emotions: ['Awkward'],
				pains: ['No beginner group at a convenient time'],
				opportunities: ['Beginner evening group']
			},
			{
				id: 'purchase',
				title: 'Purchase',
				mood: 2,
				actions: ['Buys a 10-class pass'],
				touchpoints: ['App', 'Coach'],
				thoughts: ['The coach noticed my back'],
				emotions: ['Relief'],
				opportunities: ['Offer a progress check after 5 classes']
			}
		]
	},
	controls: {
		stages: {
			type: 'json',
			label: 'Stages',
			description:
				'Columns with actions, touchpoints, thoughts, emotions, pains, opportunities and mood −2…2.',
			example: [{ id: '', title: '', mood: 0, actions: [''] }]
		},
		rows: {
			type: 'json',
			label: 'Rows',
			description: 'Rows to show, in order.',
			example: ['actions', 'emotions', 'pains']
		},
		guide: {
			type: 'boolean',
			label: 'Guide',
			description: 'Show the reference and practice notes.'
		},
		title: { type: 'text', label: 'Title', description: 'Overrides the framework name.' },
		description: {
			type: 'text',
			label: 'Description',
			description: 'Overrides the framework note.'
		},
		class: { type: 'text', label: 'Class', description: 'Extra classes on the section.' }
	},
	presets: {
		'Short map': { rows: ['actions', 'emotions', 'pains'] },
		Empty: { stages: [] }
	}
} satisfies ContractStory<RecipeCustomerJourneyMap>;
