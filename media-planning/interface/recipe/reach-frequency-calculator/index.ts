import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/** Reach and frequency on MetricCalculator: Reach, average frequency and GRP from contacts. */
export interface RecipeReachFrequencyCalculator extends ComputeIntersectAll<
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
