import type { AnalyticsMetricPreset } from '$stylist/analytics/type/object/metric-preset';

/** Inputs with defaults and outputs with formats of Product-market fit survey (Sean Ellis); labels are in the message catalog. */
export const AUDIENCE_PRODUCT_MARKET_FIT_SURVEY_METRIC = {
	fields: [
		{
			id: 'very',
			value: 48
		},
		{
			id: 'somewhat',
			value: 52
		},
		{
			id: 'not',
			value: 30
		},
		{
			id: 'noLonger',
			value: 10
		}
	],
	results: [
		{
			id: 'responses',
			format: 'number',
			digits: 0
		},
		{
			id: 'veryShare',
			format: 'percent',
			digits: 1
		},
		{
			id: 'notShare',
			format: 'percent',
			digits: 1
		},
		{
			id: 'margin',
			format: 'number',
			digits: 1
		}
	]
} as const satisfies AnalyticsMetricPreset;
