import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { AnalyticsMetricField } from '$stylist/analytics/type/object/metric-field';
import type { AnalyticsMetricResult } from '$stylist/analytics/type/object/metric-result';

/** Numeric inputs and the outputs a pure function computes from them, updated as the user types. */
export interface RecipeMetricCalculator extends ComputeIntersectAll<
	[
		{
			fields: AnalyticsMetricField[];
			/** Pure computation: input values by field id → output values by result id. */
			compute: (values: Record<string, number>) => Record<string, number>;
			results: AnalyticsMetricResult[];
			/** Called with all input values after every edit. */
			onchange?: (values: Record<string, number>) => void;
			/** Caption of the inputs group. */
			inputsLabel?: string;
			/** Caption of the outputs group. */
			resultsLabel?: string;
			class?: string;
		}
	]
> {}
