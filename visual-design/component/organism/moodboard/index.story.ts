import Moodboard from '$stylist/visual-design/component/organism/moodboard/index.svelte';
import type { RecipeMoodboard } from '$stylist/visual-design/interface/recipe/moodboard';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Moodboard on MatrixLayout. */
export default {
	component: Moodboard,
	title: 'Moodboard',
	description: 'Moodboard on MatrixLayout. References that set the visual direction.',
	args: {
		entries: {
			colors: ['Colors: example'],
			typography: ['Typography: example'],
			imagery: ['Imagery: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				colors: ['']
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
} satisfies ContractStory<RecipeMoodboard>;
