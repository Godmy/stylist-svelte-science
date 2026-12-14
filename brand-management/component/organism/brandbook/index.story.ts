import Brandbook from '$stylist/brand-management/component/organism/brandbook/index.svelte';
import type { RecipeBrandbook } from '$stylist/brand-management/interface/recipe/brandbook';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Brandbook on MatrixLayout. */
export default {
	component: Brandbook,
	title: 'Brandbook',
	description: 'Brandbook on MatrixLayout. Sections of the brand guidelines.',
	args: {
		entries: {
			logo: ['Logo: example'],
			colors: ['Colors: example'],
			typography: ['Typography: example'],
			iconography: ['Iconography: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				logo: ['']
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
} satisfies ContractStory<RecipeBrandbook>;
