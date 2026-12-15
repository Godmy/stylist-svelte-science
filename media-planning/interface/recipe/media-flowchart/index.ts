import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { LayoutTimelineItem } from '$stylist/layout/type/object/timeline-layout-item';

/** Media flowchart on TimelineLayout (gantt): Channels and flights on a timeline. */
export interface RecipeMediaFlowchart extends ComputeIntersectAll<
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
