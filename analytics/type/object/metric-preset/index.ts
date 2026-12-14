import type { AnalyticsMetricField } from '$stylist/analytics/type/object/metric-field';
import type { AnalyticsMetricResult } from '$stylist/analytics/type/object/metric-result';

/** A calculator without its texts: inputs with defaults and outputs with formats; labels come from messages by id. */
export type AnalyticsMetricPreset = {
	fields: readonly Omit<AnalyticsMetricField, 'label'>[];
	results: readonly Omit<AnalyticsMetricResult, 'label' | 'hint'>[];
};
