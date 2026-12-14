import EditorialPolicy from '$stylist/content-management/component/organism/editorial-policy/index.svelte';
import type { RecipeEditorialPolicy } from '$stylist/content-management/interface/recipe/editorial-policy';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Editorial policy on StructuredTextEditor. */
export default {
	component: EditorialPolicy,
	title: 'EditorialPolicy',
	description: 'Editorial policy on StructuredTextEditor. Rules every author and editor follows.',
	args: {
		values: {
			mission: 'Mission: example text'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				mission: ''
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
			values: {}
		}
	}
} satisfies ContractStory<RecipeEditorialPolicy>;
