import CostMetricsCalculator from '$stylist/media-planning/component/organism/cost-metrics-calculator/index.svelte';
import type { RecipeCostMetricsCalculator } from '$stylist/media-planning/interface/recipe/cost-metrics-calculator';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Cost metrics: CPM, CPP, CPC, CPA on MetricCalculator. */
export default {
	component: CostMetricsCalculator,
	title: 'CostMetricsCalculator',
	description:
		'Cost metrics: CPM, CPP, CPC, CPA on MetricCalculator. What a thousand contacts, a rating point, a click and an action cost.',
	args: {
		values: {}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Initial inputs by id.',
			example: {
				cost: 500000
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
				cost: 1000000,
				impressions: 4000000
			}
		}
	}
} satisfies ContractStory<RecipeCostMetricsCalculator>;
