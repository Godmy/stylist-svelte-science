import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/** Cost metrics: CPM, CPP, CPC, CPA on MetricCalculator: What a thousand contacts, a rating point, a click and an action cost. */
export interface RecipeCostMetricsCalculator extends ComputeIntersectAll<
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
