import ChatbotScenario from '$stylist/sales-funnels/component/organism/chatbot-scenario/index.svelte';
import type { RecipeChatbotScenario } from '$stylist/sales-funnels/interface/recipe/chatbot-scenario';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Chatbot scenario on GraphLayout. */
export default {
	component: ChatbotScenario,
	title: 'ChatbotScenario',
	description: 'Chatbot scenario on GraphLayout. Bot replies branching on the user’s answers.',
	args: {
		steps: [
			{
				id: 'hello',
				title: 'Hello! What do you need?'
			},
			{
				id: 'price',
				title: 'Price list'
			},
			{
				id: 'support',
				title: 'Support form'
			},
			{
				id: 'manager',
				title: 'Hand over to a manager',
				tone: 'accent'
			}
		],
		links: [
			{
				from: 'hello',
				to: 'price',
				condition: '“Prices”'
			},
			{
				from: 'hello',
				to: 'support',
				condition: '“Problem”'
			},
			{
				from: 'support',
				to: 'manager',
				condition: 'not solved'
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
} satisfies ContractStory<RecipeChatbotScenario>;
