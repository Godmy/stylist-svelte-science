import type { AnalyticsMetricPreset } from '$stylist/analytics/type/object/metric-preset';

/** Inputs with defaults and outputs with formats of Reach and frequency; labels are in the message catalog. */
export const MEDIA_PLANNING_REACH_FREQUENCY_CALCULATOR_METRIC = {
	fields: [
		{
			id: 'population',
			value: 1000000
		},
		{
			id: 'reached',
			value: 400000
		},
		{
			id: 'impressions',
			value: 1200000
		}
	],
	results: [
		{
			id: 'reach',
			format: 'percent',
			digits: 1
		},
		{
			id: 'frequency',
			format: 'number',
			digits: 2
		},
		{
			id: 'grp',
			format: 'number',
			digits: 1
		}
	]
} as const satisfies AnalyticsMetricPreset;
