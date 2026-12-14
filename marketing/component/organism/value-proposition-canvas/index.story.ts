import ValuePropositionCanvas from '$stylist/marketing/component/organism/value-proposition-canvas/index.svelte';
import type { RecipeValuePropositionCanvas } from '$stylist/marketing/interface/recipe/value-proposition-canvas';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Value Proposition Canvas on CanvasLayout: value map beside the customer profile. */
export default {
	component: ValuePropositionCanvas,
	title: 'ValuePropositionCanvas',
	description: 'Value Proposition Canvas on CanvasLayout: value map beside the customer profile.',
	args: {
		entries: {
			productsServices: ['Reporting dashboard'],
			painRelievers: ['Auto-import from ad cabinets'],
			gainCreators: ['Weekly insights email'],
			customerJobs: ['Report to the CEO'],
			pains: ['Manual spreadsheets'],
			gains: ['Clear ROI']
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
} satisfies ContractStory<RecipeValuePropositionCanvas>;
