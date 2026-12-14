import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutTimelineItem } from '$stylist/layout/type/object/timeline-layout-item';

/** Content plan on TimelineLayout (gantt): Pieces of content on a timeline. */
export interface RecipeContentPlan extends ComputeIntersectAll<
	[
		{
			items: LayoutTimelineItem[];
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
