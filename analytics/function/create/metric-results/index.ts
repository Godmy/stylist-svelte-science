import type { AnalyticsMetricResult } from '$stylist/analytics/type/object/metric-result';

/** MetricCalculator outputs from a preset: labels from messages by id. */
export function createMetricResults<TId extends string>(
	results: readonly (Omit<AnalyticsMetricResult, 'label' | 'id' | 'hint'> & { id: TId })[],
	t: (key: NoInfer<TId>) => string
): AnalyticsMetricResult[] {
	return results.map((result) => ({ ...result, label: t(result.id) }));
}
