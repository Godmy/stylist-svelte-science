import type { AnalyticsMetricPreset } from '$stylist/analytics/type/object/metric-preset';

/** Inputs with defaults and outputs with formats of Funnel unit economics; labels are in the message catalog. */
export const SALES_FUNNELS_FUNNEL_UNIT_ECONOMICS_METRIC = {
	fields: [
		{
			id: 'visitors',
			value: 10000
		},
		{
			id: 'leadRate',
			value: 5,
			unit: '%',
			step: 0.1
		},
		{
			id: 'saleRate',
			value: 10,
			unit: '%',
			step: 0.1
		},
		{
			id: 'averageCheck',
			value: 5000
		},
		{
			id: 'margin',
			value: 60,
			unit: '%'
		},
		{
			id: 'budget',
			value: 100000
		}
	],
	results: [
		{
			id: 'leads',
			format: 'number',
			digits: 0
		},
		{
			id: 'sales',
			format: 'number',
			digits: 0
		},
		{
			id: 'revenue',
			format: 'money',
			digits: 2
		},
		{
			id: 'grossProfit',
			format: 'money',
			digits: 2
		},
		{
			id: 'cac',
			format: 'money',
			digits: 2
		},
		{
			id: 'romi',
			format: 'percent',
			digits: 1
		}
	]
} as const satisfies AnalyticsMetricPreset;
