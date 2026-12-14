import InfoStyleChecker from '$stylist/copywriting/component/organism/info-style-checker/index.svelte';
import type { RecipeInfoStyleChecker } from '$stylist/copywriting/interface/recipe/info-style-checker';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Info-style checker on StructuredTextEditor. */
export default {
	component: InfoStyleChecker,
	title: 'InfoStyleChecker',
	description: 'Info-style checker on StructuredTextEditor. Finds empty words that weaken a text.',
	args: {
		values: {
			text: 'We are a very innovative company with a unique, world-class approach.'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				text: ''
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
} satisfies ContractStory<RecipeInfoStyleChecker>;
