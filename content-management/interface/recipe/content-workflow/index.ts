import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { LayoutTimelineItem } from '$stylist/layout/type/object/timeline-layout-item';

/** Content workflow on TimelineLayout (kanban): Pieces of content by production stage. */
export interface RecipeContentWorkflow extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			items: LayoutTimelineItem[];
			/** Columns in order; the localized default stages when omitted. Items match them by `lane`. */
			lanes?: string[];
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
