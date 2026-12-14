import BuyerPersona from '$stylist/marketing/component/organism/buyer-persona/index.svelte';
import type { RecipeBuyerPersona } from '$stylist/marketing/interface/recipe/buyer-persona';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Buyer personas on CardsLayout; empty fields show a placeholder. */
export default {
	component: BuyerPersona,
	title: 'BuyerPersona',
	description: 'Buyer personas on CardsLayout; empty fields show a placeholder.',
	args: {
		columns: 2,
		personas: [
			{
				id: 'anna',
				name: 'Anna, 34',
				role: 'Marketing lead',
				demographics: 'Moscow, agency of 20 people',
				goals: ['Prove ROI to the CEO'],
				pains: ['Reports take a day'],
				channels: ['Telegram', 'Conferences'],
				objections: ['Another tool to learn'],
				quote: 'I need numbers I can trust.'
			},
			{
				id: 'oleg',
				name: 'Oleg, 45',
				role: 'Founder',
				goals: ['Profitability']
			}
		]
	},
	controls: {
		personas: {
			type: 'json',
			label: 'Personas',
			example: [
				{
					id: '',
					name: '',
					goals: ['']
				}
			]
		},
		columns: {
			type: 'range',
			label: 'Columns',
			min: 1,
			max: 4,
			step: 1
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
		Single: {
			columns: 1
		}
	}
} satisfies ContractStory<RecipeBuyerPersona>;
