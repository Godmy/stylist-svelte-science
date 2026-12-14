import type { AnalyticsMetricPreset } from '$stylist/analytics/type/object/metric-preset';

/** Inputs with defaults and outputs with formats of A/B test plan; labels are in the message catalog. */
export const ANALYTICS_AB_TEST_PLAN_METRIC = {
	fields: [
		{
			id: 'baseline',
			value: 5,
			unit: '%',
			step: 0.1
		},
		{
			id: 'mde',
			value: 10,
			unit: '%',
			step: 0.5
		},
		{
			id: 'dailyVisitors',
			value: 2000
		},
		{
			id: 'variants',
			value: 2
		}
	],
	results: [
		{
			id: 'sample',
			format: 'number',
			digits: 0
		},
		{
			id: 'total',
			format: 'number',
			digits: 0
		},
		{
			id: 'days',
			format: 'number',
			digits: 0
		}
	]
} as const satisfies AnalyticsMetricPreset;
