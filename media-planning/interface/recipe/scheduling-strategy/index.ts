import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MEDIA_PLANNING_SCHEDULING_STRATEGY_ZONE } from '$stylist/media-planning/const/array/scheduling-strategy-zone';

/** Scheduling strategy on MatrixLayout: How the budget is spread over time; highlight the chosen one. */
export interface RecipeSchedulingStrategy extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_MEDIA_PLANNING_SCHEDULING_STRATEGY_ZONE)[number]>,
		{
			/** Zones to highlight, for example the chosen ones. */
			selected?: (typeof TOKEN_MEDIA_PLANNING_SCHEDULING_STRATEGY_ZONE)[number][];
		}
	]
> {}
