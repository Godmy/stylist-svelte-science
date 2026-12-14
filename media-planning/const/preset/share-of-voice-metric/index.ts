import type { AnalyticsMetricPreset } from '$stylist/analytics/type/object/metric-preset';

/** Inputs with defaults and outputs with formats of Share of voice; labels are in the message catalog. */
export const MEDIA_PLANNING_SHARE_OF_VOICE_METRIC = {
	fields: [
		{
			id: 'brandSpend',
			value: 2000000
		},
		{
			id: 'marketSpend',
			value: 10000000
		},
		{
			id: 'marketShare',
			value: 15,
			unit: '%',
			step: 0.1
		}
	],
	results: [
		{
			id: 'sov',
			format: 'percent',
			digits: 1
		},
		{
			id: 'esov',
			format: 'number',
			digits: 1
		}
	]
} as const satisfies AnalyticsMetricPreset;
