import MessengerSequence from '$stylist/sales-funnels/component/organism/messenger-sequence/index.svelte';
import type { RecipeMessengerSequence } from '$stylist/sales-funnels/interface/recipe/messenger-sequence';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Messenger sequence on GraphLayout. */
export default {
	component: MessengerSequence,
	title: 'MessengerSequence',
	description: 'Messenger sequence on GraphLayout. Messages with triggers and delays.',
	args: {
		steps: [
			{
				id: 'start',
				title: 'Subscription'
			},
			{
				id: 'gift',
				title: 'Gift checklist'
			},
			{
				id: 'question',
				title: 'Question about the goal'
			},
			{
				id: 'call',
				title: 'Call invitation',
				tone: 'accent'
			}
		],
		links: [
			{
				from: 'start',
				to: 'gift',
				condition: 'subscribed'
			},
			{
				from: 'gift',
				to: 'question',
				delay: '1 hour'
			},
			{
				from: 'question',
				to: 'call',
				condition: 'replied'
			}
		]
	},
	controls: {
		steps: {
			type: 'json',
			label: 'Steps',
			description: 'Blocks of the scenario.',
			example: [
				{
					id: '',
					title: ''
				}
			]
		},
		links: {
			type: 'json',
			label: 'Links',
			description: 'Transitions.',
			example: [
				{
					from: '',
					to: '',
					condition: '',
					delay: ''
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
		'Without links': {
			links: []
		}
	}
} satisfies ContractStory<RecipeMessengerSequence>;
