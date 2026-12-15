import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { LayoutTimelineItem } from '$stylist/layout/type/object/timeline-layout-item';

/** Content plan on TimelineLayout (gantt): Pieces of content on a timeline. */
export interface RecipeContentPlan extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			items: LayoutTimelineItem[];
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
