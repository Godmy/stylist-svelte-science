import type { AnalyticsMetricPreset } from '$stylist/analytics/type/object/metric-preset';

/** Inputs with defaults and outputs with formats of Unit economics; labels are in the message catalog. */
export const ANALYTICS_UNIT_ECONOMICS_METRIC = {
	fields: [
		{
			id: 'arppu',
			value: 2000
		},
		{
			id: 'margin',
			value: 70,
			unit: '%'
		},
		{
			id: 'churn',
			value: 5,
			unit: '%',
			step: 0.1
		},
		{
			id: 'cac',
			value: 8000
		}
	],
	results: [
		{
			id: 'ltv',
			format: 'money',
			digits: 2
		},
		{
			id: 'ltvCac',
			format: 'ratio',
			digits: 2
		},
		{
			id: 'payback',
			format: 'number',
			digits: 1
		},
		{
			id: 'lifetime',
			format: 'number',
			digits: 1
		}
	]
} as const satisfies AnalyticsMetricPreset;
