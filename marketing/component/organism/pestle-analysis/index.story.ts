import PestleAnalysis from '$stylist/marketing/component/organism/pestle-analysis/index.svelte';
import type { RecipePestleAnalysis } from '$stylist/marketing/interface/recipe/pestle-analysis';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** PESTLE on a 3×2 MatrixLayout. */
export default {
	component: PestleAnalysis,
	title: 'PestleAnalysis',
	description: 'PESTLE on a 3×2 MatrixLayout.',
	args: {
		entries: {
			political: ['Import quotas'],
			economic: ['Inflation 8%'],
			technological: ['AI assistants in support']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				zone: ['']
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
} satisfies ContractStory<RecipePestleAnalysis>;
