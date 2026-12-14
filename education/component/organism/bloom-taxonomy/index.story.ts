import BloomTaxonomy from '$stylist/education/component/organism/bloom-taxonomy/index.svelte';
import type { RecipeBloomTaxonomy } from '$stylist/education/interface/recipe/bloom-taxonomy';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Bloom’s taxonomy on PyramidLayout. */
export default {
	component: BloomTaxonomy,
	title: 'BloomTaxonomy',
	description:
		'Bloom’s taxonomy on PyramidLayout. Learning objectives from remembering at the base to creating at the top.',
	args: {
		entries: {
			create: ['Create: example'],
			evaluate: ['Evaluate: example'],
			analyze: ['Analyze: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				create: ['']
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
} satisfies ContractStory<RecipeBloomTaxonomy>;
