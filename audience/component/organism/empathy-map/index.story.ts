import EmpathyMap from '$stylist/audience/component/organism/empathy-map/index.svelte';
import type { RecipeEmpathyMap } from '$stylist/audience/interface/recipe/empathy-map';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Empathy map on MatrixLayout. */
export default {
	component: EmpathyMap,
	title: 'EmpathyMap',
	description:
		'Empathy map on MatrixLayout. What a person thinks, feels, sees, hears, says and does, and the pains and gains that follow.',
	args: {
		entries: {
			thinkFeel: ['Am I wasting the budget?'],
			see: ['Competitors publish case studies every week'],
			hear: ['CEO: “What did we get for this money?”'],
			sayDo: ['Says “we are data-driven”', 'Builds reports in spreadsheets'],
			pains: ['Manual reporting'],
			gains: ['Clear attribution of leads']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				thinkFeel: ['']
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
} satisfies ContractStory<RecipeEmpathyMap>;
