import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';

/** Media plan on CardsLayout: goals with metrics and targets, audiences, channels with frequency and metrics. */
export interface RecipeMediaPlan extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			mediaPlan: PublishingMediaPlan;
			/** Columns of every card group at the widest breakpoint; 3 by default. */
			columns?: number;
			title?: string;
			/** The plan title and period when omitted. */
			description?: string;
			class?: string;
		}
	]
> {}
