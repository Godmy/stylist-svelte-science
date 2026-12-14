import WarmUpScenario from '$stylist/sales-funnels/component/organism/warm-up-scenario/index.svelte';
import type { RecipeWarmUpScenario } from '$stylist/sales-funnels/interface/recipe/warm-up-scenario';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Warm-up scenario on GraphLayout. */
export default {
	component: WarmUpScenario,
	title: 'WarmUpScenario',
	description:
		'Warm-up scenario on GraphLayout. Touches that warm the audience up, with conditions and pauses.',
	args: {
		steps: [
			{
				id: 'post',
				title: 'Useful post'
			},
			{
				id: 'webinar',
				title: 'Webinar invitation'
			},
			{
				id: 'case',
				title: 'Client case'
			},
			{
				id: 'offer',
				title: 'Offer',
				tone: 'accent'
			}
		],
		links: [
			{
				from: 'post',
				to: 'webinar',
				delay: '1 day'
			},
			{
				from: 'webinar',
				to: 'case',
				condition: 'registered',
				delay: '2 days'
			},
			{
				from: 'webinar',
				to: 'offer',
				condition: 'attended'
			},
			{
				from: 'case',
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
} satisfies ContractStory<RecipeWarmUpScenario>;
