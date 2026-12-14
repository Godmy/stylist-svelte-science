import LeanCanvas from '$stylist/marketing/component/organism/lean-canvas/index.svelte';
import type { RecipeLeanCanvas } from '$stylist/marketing/interface/recipe/lean-canvas';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Lean Canvas on CanvasLayout. */
export default {
	component: LeanCanvas,
	title: 'LeanCanvas',
	description: 'Lean Canvas on CanvasLayout.',
	args: {
		entries: {
			problem: ['Reports take a day'],
			solution: ['One-click report'],
			uniqueValueProposition: ['Marketing report in 5 minutes'],
			customerSegments: ['Small agencies'],
			keyMetrics: ['Weekly active teams']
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
} satisfies ContractStory<RecipeLeanCanvas>;
