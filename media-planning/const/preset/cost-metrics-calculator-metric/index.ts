import type { AnalyticsMetricPreset } from '$stylist/analytics/type/object/metric-preset';

/** Inputs with defaults and outputs with formats of Cost metrics: CPM, CPP, CPC, CPA; labels are in the message catalog. */
export const MEDIA_PLANNING_COST_METRICS_CALCULATOR_METRIC = {
	fields: [
		{
			id: 'cost',
			value: 500000
		},
		{
			id: 'impressions',
			value: 2000000
		},
		{
			id: 'grp',
			value: 150
		},
		{
			id: 'clicks',
			value: 20000
		},
		{
			id: 'conversions',
			value: 500
		}
	],
	results: [
		{
			id: 'cpm',
			format: 'money',
			digits: 2
		},
		{
			id: 'cpp',
			format: 'money',
			digits: 2
		},
		{
			id: 'cpc',
			format: 'money',
			digits: 2
		},
		{
			id: 'cpa',
			format: 'money',
			digits: 2
		},
		{
			id: 'ctr',
			format: 'percent',
			digits: 2
		},
		{
			id: 'cr',
			format: 'percent',
			digits: 2
		}
	]
} as const satisfies AnalyticsMetricPreset;
