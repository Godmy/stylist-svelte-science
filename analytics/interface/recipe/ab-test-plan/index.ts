import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/** A/B test plan on MetricCalculator: Sample size and duration for 95% confidence and 80% power. */
export interface RecipeAbTestPlan extends ComputeIntersectAll<
	[
		{
			/** Initial inputs by id; the preset defaults when omitted. */
			values?: Partial<Record<string, number>>;
			/** Called with all inputs after every edit. */
			onchange?: (values: Record<string, number>) => void;
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
