import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/** Unit economics on MetricCalculator: Lifetime value, LTV/CAC and payback of a paying customer. */
export interface RecipeUnitEconomics extends ComputeIntersectAll<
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
