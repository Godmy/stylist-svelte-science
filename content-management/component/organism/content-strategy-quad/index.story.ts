import ContentStrategyQuad from '$stylist/content-management/component/organism/content-strategy-quad/index.svelte';
import type { RecipeContentStrategyQuad } from '$stylist/content-management/interface/recipe/content-strategy-quad';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Content strategy quad on MatrixLayout. */
export default {
	component: ContentStrategyQuad,
	title: 'ContentStrategyQuad',
	description:
		'Content strategy quad on MatrixLayout. Content components and people components around the core strategy.',
	args: {
		entries: {
			substance: ['Substance: example'],
			structure: ['Structure: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				substance: ['']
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
} satisfies ContractStory<RecipeContentStrategyQuad>;
