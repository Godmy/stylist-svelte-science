import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';

/** Ratings: GRP, TRP, affinity on MetricCalculator: Ratings of one spot and of the whole campaign. */
export interface RecipeRatingsCalculator extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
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
