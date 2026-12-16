import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';
import type { PublishingContentPlan } from '$stylist/publishing/type/object/content-plan';

/**
 * Content plan as a table: every planned publication with its goal, audience, topic, rubric,
 * format, type, channels, metric, date, owner and status, and the answers it still lacks.
 */
export interface RecipeContentPlan extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			contentPlan: PublishingContentPlan;
			/** Media plan the items refer to; without it goals, audiences and channels are unresolved. */
			mediaPlan?: PublishingMediaPlan;
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
