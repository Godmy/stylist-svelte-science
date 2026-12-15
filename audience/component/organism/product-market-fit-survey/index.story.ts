import ProductMarketFitSurvey from '$stylist/audience/component/organism/product-market-fit-survey/index.svelte';
import type { RecipeProductMarketFitSurvey } from '$stylist/audience/interface/recipe/product-market-fit-survey';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Product-market fit survey (Sean Ellis) on MetricCalculator. */
export default {
	component: ProductMarketFitSurvey,
	title: 'ProductMarketFitSurvey',
	description:
		'Product-market fit survey (Sean Ellis) on MetricCalculator. “How would you feel if you could no longer use the product?” 40% “very disappointed” is the benchmark.',
	args: {
		values: {}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Initial inputs by id.',
			example: {
				very: 48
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
				very: 96,
				somewhat: 104
			}
		}
	}
} satisfies ContractStory<RecipeProductMarketFitSurvey>;
