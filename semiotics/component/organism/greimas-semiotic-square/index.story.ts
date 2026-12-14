import GreimasSemioticSquare from '$stylist/semiotics/component/organism/greimas-semiotic-square/index.svelte';
import type { RecipeGreimasSemioticSquare } from '$stylist/semiotics/interface/recipe/greimas-semiotic-square';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Greimas semiotic square on MatrixLayout. */
export default {
	component: GreimasSemioticSquare,
	title: 'GreimasSemioticSquare',
	description:
		'Greimas semiotic square on MatrixLayout. Two opposed terms, their negations and the meanings between them.',
	args: {
		entries: {
			s1: ['S1: example'],
			s2: ['S2: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				s1: ['']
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
} satisfies ContractStory<RecipeGreimasSemioticSquare>;
