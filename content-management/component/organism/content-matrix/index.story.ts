import ContentMatrix from '$stylist/content-management/component/organism/content-matrix/index.svelte';
import type { RecipeContentMatrix } from '$stylist/content-management/interface/recipe/content-matrix';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Content marketing matrix on MatrixLayout. */
export default {
	component: ContentMatrix,
	title: 'ContentMatrix',
	description:
		'Content marketing matrix on MatrixLayout. Content by its appeal and by the stage it serves.',
	args: {
		entries: {
			entertain: ['Entertain: example'],
			educate: ['Educate: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				entertain: ['']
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
} satisfies ContractStory<RecipeContentMatrix>;
