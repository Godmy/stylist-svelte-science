import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_ANALYTICS_NORTH_STAR_METRIC_ZONE } from '$stylist/analytics/const/array/north-star-metric-zone';

/** North Star metric on RadialLayout: One metric of delivered value and the inputs that move it. */
export interface RecipeNorthStarMetric extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_ANALYTICS_NORTH_STAR_METRIC_ZONE)[number]>,
		{
			/** Title of the centre; the default centre name when omitted. */
			subject?: string;
		}
	]
> {}
