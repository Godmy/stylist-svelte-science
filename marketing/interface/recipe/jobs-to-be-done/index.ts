import type { MarketingJobStory } from '$stylist/marketing/type/object/job-story';

/** Job stories as structured cards. */
export interface RecipeJobsToBeDone {
	jobs: MarketingJobStory[];
	title?: string;
	description?: string;
	/** Columns at the widest breakpoint; 2 by default. */
	columns?: number;
	class?: string;
}
