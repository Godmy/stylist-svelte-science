import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { MarketingJobStory } from '$stylist/marketing/type/object/job-story';

/** Job stories as structured cards. */
export interface RecipeJobsToBeDone extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			jobs: MarketingJobStory[];
			title?: string;
			description?: string;
			/** Columns at the widest breakpoint; 2 by default. */
			columns?: number;
			class?: string;
		}
	]
> {}
