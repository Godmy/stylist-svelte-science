import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { PublishingIdea } from '$stylist/publishing/type/object/idea';
import type { PublishingTopic } from '$stylist/publishing/type/object/topic';

/** Topic queue: ideas waiting for the content plan, highest priority and oldest first; taken ideas are hidden. */
export interface RecipeTopicQueue extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			ideas: PublishingIdea[];
			/** Topics of the content plan; typical topic ids fall back to their names. */
			topics?: PublishingTopic[];
			/** Show at most this many ideas. */
			limit?: number;
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
