import VisualHierarchyAudit from '$stylist/visual-design/component/organism/visual-hierarchy-audit/index.svelte';
import type { RecipeVisualHierarchyAudit } from '$stylist/visual-design/interface/recipe/visual-hierarchy-audit';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Visual hierarchy audit on ScaleLayout. */
export default {
	component: VisualHierarchyAudit,
	title: 'VisualHierarchyAudit',
	description:
		'Visual hierarchy audit on ScaleLayout. Rate the screen from 1 to 5 on each principle.',
	args: {
		scores: {
			size: 2,
			color: 4,
			contrast: 1,
			alignment: 3,
			proximity: 5,
			whitespace: 2,
			repetition: 4
		},
		subject: 'Checkout page'
	},
	controls: {
		scores: {
			type: 'json',
			label: 'Scores',
			description: 'Criterion → 0…5.',
			example: {
				size: 5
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
} satisfies ContractStory<RecipeVisualHierarchyAudit>;
