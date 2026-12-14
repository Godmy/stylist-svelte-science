import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutTimelineItem } from '$stylist/layout/type/object/timeline-layout-item';

/** Content calendar on TimelineLayout (calendar): Publications grouped by month. */
export interface RecipeContentCalendar extends ComputeIntersectAll<
	[
		{
			items: LayoutTimelineItem[];
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
