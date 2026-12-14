import type { AnalyticsMetricField } from '$stylist/analytics/type/object/metric-field';

/** MetricCalculator inputs from a preset: labels from messages by id, defaults replaced by `values`. */
export function createMetricFields<TId extends string>(
	fields: readonly (Omit<AnalyticsMetricField, 'label' | 'id'> & { id: TId })[],
	values: Partial<Record<string, number>> | undefined,
	t: (key: NoInfer<TId>) => string
): AnalyticsMetricField[] {
	return fields.map((field) => ({
		...field,
		label: t(field.id),
		value: values?.[field.id] ?? field.value
	}));
}
