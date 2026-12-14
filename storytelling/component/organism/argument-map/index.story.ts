import ArgumentMap from '$stylist/storytelling/component/organism/argument-map/index.svelte';
import type { RecipeArgumentMap } from '$stylist/storytelling/interface/recipe/argument-map';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Argument map on GraphLayout. */
export default {
	component: ArgumentMap,
	title: 'ArgumentMap',
	description: 'Argument map on GraphLayout. A claim, its reasons and objections as a tree.',
	args: {
		steps: [
			{
				id: 'claim',
				title: 'Switch to a four-day week',
				tone: 'accent'
			},
			{
				id: 'reason',
				title: 'Productivity stays the same',
				tone: 'positive'
			},
			{
				id: 'objection',
				title: 'Clients expect answers on Fridays',
				tone: 'negative'
			},
			{
				id: 'rebuttal',
				title: 'Rotate an on-call person',
				tone: 'positive'
			}
		],
		links: [
			{
				from: 'claim',
				to: 'reason',
				condition: 'because'
			},
			{
				from: 'claim',
				to: 'objection',
				condition: 'but'
			},
			{
				from: 'objection',
				to: 'rebuttal',
				condition: 'however'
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
} satisfies ContractStory<RecipeArgumentMap>;
