/** A numeric input of MetricCalculator. */
export type AnalyticsMetricField = {
	id: string;
	label: string;
	value: number;
	min?: number;
	step?: number;
	/** Short unit after the field, for example `%` or `₽`. */
	unit?: string;
};
