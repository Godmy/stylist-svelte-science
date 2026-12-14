import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/** Layout grid on MetricCalculator: Column width from the container, columns, gutters and margins. */
export interface RecipeLayoutGrid extends ComputeIntersectAll<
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
