import KellerBrandPyramid from '$stylist/brand-management/component/organism/keller-brand-pyramid/index.svelte';
import type { RecipeKellerBrandPyramid } from '$stylist/brand-management/interface/recipe/keller-brand-pyramid';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Keller brand equity pyramid on PyramidLayout. */
export default {
	component: KellerBrandPyramid,
	title: 'KellerBrandPyramid',
	description:
		'Keller brand equity pyramid on PyramidLayout. From awareness at the base to resonance at the top.',
	args: {
		entries: {
			resonance: ['Resonance: example'],
			response: ['Judgements · Feelings: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				resonance: ['']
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
} satisfies ContractStory<RecipeKellerBrandPyramid>;
