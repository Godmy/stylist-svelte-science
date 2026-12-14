import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/** Type scale on MetricCalculator: Font sizes from a base size and a modular ratio. */
export interface RecipeTypeScale extends ComputeIntersectAll<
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
