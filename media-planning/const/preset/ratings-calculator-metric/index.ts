import type { AnalyticsMetricPreset } from '$stylist/analytics/type/object/metric-preset';

/** Inputs with defaults and outputs with formats of Ratings: GRP, TRP, affinity; labels are in the message catalog. */
export const MEDIA_PLANNING_RATINGS_CALCULATOR_METRIC = {
	fields: [
		{
			id: 'universe',
			value: 1000000
		},
		{
			id: 'audience',
			value: 50000
		},
		{
			id: 'targetUniverse',
			value: 200000
		},
		{
			id: 'targetAudience',
			value: 14000
		},
		{
			id: 'insertions',
			value: 20
		}
	],
	results: [
		{
			id: 'rating',
			format: 'percent',
			digits: 2
		},
		{
			id: 'targetRating',
			format: 'percent',
			digits: 2
		},
		{
			id: 'grp',
			format: 'number',
			digits: 1
		},
		{
			id: 'trp',
			format: 'number',
			digits: 1
		},
		{
			id: 'affinity',
			format: 'percent',
			digits: 0
		}
	]
} as const satisfies AnalyticsMetricPreset;
