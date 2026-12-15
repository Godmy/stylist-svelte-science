import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { MarketingJobStory } from '$stylist/marketing/type/object/job-story';

/** Job stories as structured cards. */
export interface RecipeJobsToBeDone extends ComputeIntersectAll<
	[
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
