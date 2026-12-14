import RatingsCalculator from '$stylist/media-planning/component/organism/ratings-calculator/index.svelte';
import type { RecipeRatingsCalculator } from '$stylist/media-planning/interface/recipe/ratings-calculator';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Ratings: GRP, TRP, affinity on MetricCalculator. */
export default {
	component: RatingsCalculator,
	title: 'RatingsCalculator',
	description:
		'Ratings: GRP, TRP, affinity on MetricCalculator. Ratings of one spot and of the whole campaign.',
	args: {
		values: {}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Initial inputs by id.',
			example: {
				universe: 1000000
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
				universe: 2000000,
				audience: 100000
			}
		}
	}
} satisfies ContractStory<RecipeRatingsCalculator>;
