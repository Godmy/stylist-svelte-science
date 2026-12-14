/** A computed output of MetricCalculator: its caption and how the number is shown. */
export type AnalyticsMetricResult = {
	id: string;
	label: string;
	/** `percent` expects percentage points (12.5 → 12.5%); `ratio` shows `×`. */
	format?: 'number' | 'percent' | 'money' | 'ratio';
	/** Fraction digits; 2 by default. */
	digits?: number;
	hint?: string;
};
