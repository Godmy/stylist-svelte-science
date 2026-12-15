import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';

/** Product-market fit survey (Sean Ellis) on MetricCalculator: “How would you feel if you could no longer use the product?” 40% “very disappointed” is the benchmark. */
export interface RecipeProductMarketFitSurvey extends ComputeIntersectAll<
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
