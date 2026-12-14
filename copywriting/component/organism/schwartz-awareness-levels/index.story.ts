import SchwartzAwarenessLevels from '$stylist/copywriting/component/organism/schwartz-awareness-levels/index.svelte';
import type { RecipeSchwartzAwarenessLevels } from '$stylist/copywriting/interface/recipe/schwartz-awareness-levels';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Schwartz awareness levels on FlowLayout. */
export default {
	component: SchwartzAwarenessLevels,
	title: 'SchwartzAwarenessLevels',
	description:
		'Schwartz awareness levels on FlowLayout. How much the reader knows decides how the text starts.',
	args: {
		entries: {
			unaware: ['Unaware: example'],
			problemAware: ['Problem aware: example'],
			solutionAware: ['Solution aware: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				unaware: ['']
			}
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
		}
	}
} satisfies ContractStory<RecipeSchwartzAwarenessLevels>;
