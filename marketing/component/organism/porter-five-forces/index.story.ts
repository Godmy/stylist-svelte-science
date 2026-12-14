import PorterFiveForces from '$stylist/marketing/component/organism/porter-five-forces/index.svelte';
import type { RecipePorterFiveForces } from '$stylist/marketing/interface/recipe/porter-five-forces';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Five forces on RadialLayout with rivalry in the centre; intensity adds a ScaleLayout with the average. */
export default {
	component: PorterFiveForces,
	title: 'PorterFiveForces',
	description:
		'Five forces on RadialLayout with rivalry in the centre; intensity adds a ScaleLayout with the average.',
	args: {
		entries: {
			rivalry: ['Five national chains'],
			newEntrants: ['Low capital needs'],
			buyers: ['Marketplaces set prices'],
			substitutes: ['Home cooking'],
			suppliers: ['Few farms nearby']
		},
		intensity: {
			rivalry: 4,
			newEntrants: 3,
			buyers: 5,
			substitutes: 2,
			suppliers: 3
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				zone: ['']
			}
		},
		intensity: {
			type: 'json',
			label: 'Intensity',
			description: 'Force → 1…5.',
			example: {
				rivalry: 3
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
		'Without ratings': {
			intensity: {}
		}
	}
} satisfies ContractStory<RecipePorterFiveForces>;
