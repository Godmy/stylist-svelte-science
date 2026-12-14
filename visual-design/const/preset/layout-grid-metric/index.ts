import type { AnalyticsMetricPreset } from '$stylist/analytics/type/object/metric-preset';

/** Inputs with defaults and outputs with formats of Layout grid; labels are in the message catalog. */
export const VISUAL_DESIGN_LAYOUT_GRID_METRIC = {
	fields: [
		{
			id: 'width',
			value: 1280,
			unit: 'px'
		},
		{
			id: 'columns',
			value: 12
		},
		{
			id: 'gutter',
			value: 24,
			unit: 'px'
		},
		{
			id: 'margin',
			value: 32,
			unit: 'px'
		}
	],
	results: [
		{
			id: 'content',
			format: 'number',
			digits: 1
		},
		{
			id: 'column',
			format: 'number',
			digits: 2
		},
		{
			id: 'span',
			format: 'number',
			digits: 1
		}
	]
} as const satisfies AnalyticsMetricPreset;
