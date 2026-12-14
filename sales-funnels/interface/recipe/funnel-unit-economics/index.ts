import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/** Funnel unit economics on MetricCalculator: From traffic and conversions to customer cost and return on marketing. */
export interface RecipeFunnelUnitEconomics extends ComputeIntersectAll<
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
