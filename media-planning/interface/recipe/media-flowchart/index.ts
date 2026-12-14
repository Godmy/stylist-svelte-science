import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutTimelineItem } from '$stylist/layout/type/object/timeline-layout-item';

/** Media flowchart on TimelineLayout (gantt): Channels and flights on a timeline. */
export interface RecipeMediaFlowchart extends ComputeIntersectAll<
	[
		{
			items: LayoutTimelineItem[];
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
