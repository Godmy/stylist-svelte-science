import ContentAudit from '$stylist/content-management/component/organism/content-audit/index.svelte';
import type { RecipeContentAudit } from '$stylist/content-management/interface/recipe/content-audit';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Content audit on ScaleLayout. */
export default {
	component: ContentAudit,
	title: 'ContentAudit',
	description:
		'Content audit on ScaleLayout. Rate a page or a piece from 1 to 5 on each criterion.',
	args: {
		scores: {
			relevance: 2,
			accuracy: 4,
			readability: 1,
			seo: 3,
			engagement: 5,
			freshness: 2
		},
		subject: 'Checkout page'
	},
	controls: {
		scores: {
			type: 'json',
			label: 'Scores',
			description: 'Criterion → 0…5.',
			example: {
				relevance: 5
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
} satisfies ContractStory<RecipeContentAudit>;
