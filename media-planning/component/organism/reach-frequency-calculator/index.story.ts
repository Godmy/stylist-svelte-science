import ReachFrequencyCalculator from '$stylist/media-planning/component/organism/reach-frequency-calculator/index.svelte';
import type { RecipeReachFrequencyCalculator } from '$stylist/media-planning/interface/recipe/reach-frequency-calculator';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Reach and frequency on MetricCalculator. */
export default {
	component: ReachFrequencyCalculator,
	title: 'ReachFrequencyCalculator',
	description:
		'Reach and frequency on MetricCalculator. Reach, average frequency and GRP from contacts.',
	args: {
		values: {}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Initial inputs by id.',
			example: {
				population: 1000000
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
		Doubled: {
			values: {
				population: 2000000,
				reached: 800000
			}
		}
	}
} satisfies ContractStory<RecipeReachFrequencyCalculator>;
