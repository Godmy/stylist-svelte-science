import type { AnalyticsMetricPreset } from '$stylist/analytics/type/object/metric-preset';

/** Inputs with defaults and outputs with formats of Type scale; labels are in the message catalog. */
export const VISUAL_DESIGN_TYPE_SCALE_METRIC = {
	fields: [
		{
			id: 'base',
			value: 16,
			unit: 'px'
		},
		{
			id: 'ratio',
			value: 1.25,
			step: 0.001
		}
	],
	results: [
		{
			id: 'small',
			format: 'number',
			digits: 1
		},
		{
			id: 'body',
			format: 'number',
			digits: 1
		},
		{
			id: 'h4',
			format: 'number',
			digits: 1
		},
		{
			id: 'h3',
			format: 'number',
			digits: 1
		},
		{
			id: 'h2',
			format: 'number',
			digits: 1
		},
		{
			id: 'h1',
			format: 'number',
			digits: 1
		}
	]
} as const satisfies AnalyticsMetricPreset;
