import WcagAccessibilityAudit from '$stylist/ux/component/organism/wcag-accessibility-audit/index.svelte';
import type { RecipeWcagAccessibilityAudit } from '$stylist/ux/interface/recipe/wcag-accessibility-audit';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** WCAG accessibility audit on ScaleLayout. */
export default {
	component: WcagAccessibilityAudit,
	title: 'WcagAccessibilityAudit',
	description:
		'WCAG accessibility audit on ScaleLayout. Rate the four WCAG principles from 1 to 5.',
	args: {
		scores: {
			perceivable: 2,
			operable: 4,
			understandable: 1,
			robust: 3
		},
		subject: 'Checkout page'
	},
	controls: {
		scores: {
			type: 'json',
			label: 'Scores',
			description: 'Criterion → 0…5.',
			example: {
				perceivable: 5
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
} satisfies ContractStory<RecipeWcagAccessibilityAudit>;
