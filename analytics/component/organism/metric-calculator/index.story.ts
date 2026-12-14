import MetricCalculator from '$stylist/analytics/component/organism/metric-calculator/index.svelte';
import { countUnitEconomics } from '$stylist/analytics/function/count/unit-economics';
import type { RecipeMetricCalculator } from '$stylist/analytics/interface/recipe/metric-calculator';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Inputs on NumberInput, outputs recomputed by a pure function and formatted for the locale. */
export default {
	component: MetricCalculator,
	title: 'MetricCalculator',
	description:
		'Inputs on NumberInput, outputs recomputed by a pure function and formatted for the locale: numbers, percent, money and ratios.',
	args: {
		fields: [
			{ id: 'arppu', label: 'Monthly revenue per customer', value: 2000 },
			{ id: 'margin', label: 'Gross margin', value: 70, unit: '%' },
			{ id: 'churn', label: 'Monthly churn', value: 5, unit: '%', step: 0.1 },
			{ id: 'cac', label: 'Acquisition cost', value: 8000 }
		],
		compute: countUnitEconomics,
		results: [
			{ id: 'ltv', label: 'LTV', format: 'money' },
			{ id: 'ltvCac', label: 'LTV / CAC', format: 'ratio' },
			{ id: 'payback', label: 'Payback, months', digits: 1, hint: 'CAC divided by monthly margin' }
		]
	},
	controls: {
		inputsLabel: {
			type: 'text',
			label: 'Inputs label',
			description: 'Caption of the inputs group.'
		},
		resultsLabel: {
			type: 'text',
			label: 'Results label',
			description: 'Caption of the outputs group.'
		},
		class: { type: 'text', label: 'Class', description: 'Extra classes on the root.' }
	},
	presets: {
		'Custom captions': { inputsLabel: 'Customer', resultsLabel: 'Economics' }
	}
} satisfies ContractStory<RecipeMetricCalculator>;
