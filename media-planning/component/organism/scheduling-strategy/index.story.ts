import SchedulingStrategy from '$stylist/media-planning/component/organism/scheduling-strategy/index.svelte';
import type { RecipeSchedulingStrategy } from '$stylist/media-planning/interface/recipe/scheduling-strategy';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Scheduling strategy on MatrixLayout. */
export default {
	component: SchedulingStrategy,
	title: 'SchedulingStrategy',
	description:
		'Scheduling strategy on MatrixLayout. How the budget is spread over time; highlight the chosen one.',
	args: {
		entries: {
			continuity: ['Continuity: example'],
			flighting: ['Flighting: example']
		},
		selected: ['continuity']
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				continuity: ['']
			}
		},
		selected: {
			type: 'json',
			label: 'Selected',
			description: 'Highlighted zones.',
			example: ['continuity']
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
			entries: {}
		},
		'Two selected': {
			selected: ['continuity', 'pulsing']
		}
	}
} satisfies ContractStory<RecipeSchedulingStrategy>;
