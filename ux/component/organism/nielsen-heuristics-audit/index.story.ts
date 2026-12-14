import NielsenHeuristicsAudit from '$stylist/ux/component/organism/nielsen-heuristics-audit/index.svelte';
import type { RecipeNielsenHeuristicsAudit } from '$stylist/ux/interface/recipe/nielsen-heuristics-audit';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Nielsen heuristics audit on ScaleLayout. */
export default {
	component: NielsenHeuristicsAudit,
	title: 'NielsenHeuristicsAudit',
	description:
		'Nielsen heuristics audit on ScaleLayout. Rate the interface from 1 (violated) to 5 (fully met).',
	args: {
		scores: {
			visibility: 2,
			match: 4,
			control: 1,
			consistency: 3,
			errorPrevention: 5,
			recognition: 2,
			flexibility: 4,
			minimalism: 1,
			recovery: 3,
			help: 5
		},
		subject: 'Checkout page'
	},
	controls: {
		scores: {
			type: 'json',
			label: 'Scores',
			description: 'Criterion → 0…5.',
			example: {
				visibility: 5
			}
		},
		subject: {
			type: 'text',
			label: 'Subject',
			description: 'What is rated.'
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
		Unrated: {
			scores: {}
		}
	}
} satisfies ContractStory<RecipeNielsenHeuristicsAudit>;
