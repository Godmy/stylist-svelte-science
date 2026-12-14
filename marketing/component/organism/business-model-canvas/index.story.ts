import BusinessModelCanvas from '$stylist/marketing/component/organism/business-model-canvas/index.svelte';
import type { RecipeBusinessModelCanvas } from '$stylist/marketing/interface/recipe/business-model-canvas';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Business Model Canvas on CanvasLayout with the classic nine-block grid. */
export default {
	component: BusinessModelCanvas,
	title: 'BusinessModelCanvas',
	description: 'Business Model Canvas on CanvasLayout with the classic nine-block grid.',
	args: {
		entries: {
			keyPartners: ['Tea farms'],
			keyActivities: ['Blending', 'Delivery'],
			valuePropositions: ['Fresh tea every month'],
			customerSegments: ['Office workers'],
			revenueStreams: ['Subscription']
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
} satisfies ContractStory<RecipeBusinessModelCanvas>;
