import RfmAnalysis from '$stylist/audience/component/organism/rfm-analysis/index.svelte';
import type { RecipeRfmAnalysis } from '$stylist/audience/interface/recipe/rfm-analysis';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** RFM analysis on MatrixLayout. */
export default {
	component: RfmAnalysis,
	title: 'RfmAnalysis',
	description:
		'RFM analysis on MatrixLayout. Customers grouped by recency, frequency and monetary value of purchases; highlight the segments to work with.',
	args: {
		entries: {
			champions: ['Early access, ask for reviews'],
			newcomers: ['Onboarding series'],
			atRisk: ['Personal win-back offer'],
			cannotLose: ['Call and ask what went wrong']
		},
		values: {
			champions: '412',
			loyal: '980',
			potential: '640',
			newcomers: '530',
			attention: '720',
			atRisk: '390',
			cannotLose: '85',
			hibernating: '1450',
			lost: '2300'
		},
		selected: ['atRisk', 'cannotLose']
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				champions: ['']
			}
		},
		values: {
			type: 'json',
			label: 'Values',
			description: 'Metric by zone.',
			example: {
				champions: ''
			}
		},
		selected: {
			type: 'json',
			label: 'Selected',
			description: 'Highlighted zones.',
			example: ['champions']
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
		'Without metrics': {
			values: {}
		},
		'Two selected': {
			selected: ['champions', 'lost']
		}
	}
} satisfies ContractStory<RecipeRfmAnalysis>;
