import PeirceSignAnalysis from '$stylist/semiotics/component/organism/peirce-sign-analysis/index.svelte';
import type { RecipePeirceSignAnalysis } from '$stylist/semiotics/interface/recipe/peirce-sign-analysis';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Peirce sign analysis on RadialLayout. */
export default {
	component: PeirceSignAnalysis,
	title: 'PeirceSignAnalysis',
	description:
		'Peirce sign analysis on RadialLayout. The sign as a triad: what stands, for what, and for whom.',
	args: {
		entries: {
			representamen: ['Representamen: example'],
			object: ['Object: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				representamen: ['']
			}
		},
		subject: {
			type: 'text',
			label: 'Subject',
			description: 'Title of the centre.'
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
		},
		'Named subject': {
			subject: 'Northwind Tea'
		}
	}
} satisfies ContractStory<RecipePeirceSignAnalysis>;
