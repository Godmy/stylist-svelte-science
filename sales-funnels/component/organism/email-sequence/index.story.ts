import EmailSequence from '$stylist/sales-funnels/component/organism/email-sequence/index.svelte';
import type { RecipeEmailSequence } from '$stylist/sales-funnels/interface/recipe/email-sequence';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Email sequence on GraphLayout. */
export default {
	component: EmailSequence,
	title: 'EmailSequence',
	description: 'Email sequence on GraphLayout. Letters with send conditions and delays.',
	args: {
		steps: [
			{
				id: 'welcome',
				title: 'Welcome letter'
			},
			{
				id: 'guide',
				title: 'Guide'
			},
			{
				id: 'reminder',
				title: 'Reminder'
			},
			{
				id: 'offer',
				title: 'Offer',
				tone: 'accent'
			}
		],
		links: [
			{
				from: 'welcome',
				to: 'guide',
				delay: '1 day'
			},
			{
				from: 'guide',
				to: 'offer',
				condition: 'opened',
				delay: '2 days'
			},
			{
				from: 'guide',
				to: 'reminder',
				condition: 'not opened',
				delay: '2 days'
			},
			{
				from: 'reminder',
				to: 'offer',
				delay: '1 day'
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
} satisfies ContractStory<RecipeEmailSequence>;
