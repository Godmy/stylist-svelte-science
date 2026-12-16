import type { PublishingGoal } from '$stylist/publishing/type/object/goal';
import type { PublishingAudience } from '$stylist/publishing/type/object/audience';
import type { PublishingChannel } from '$stylist/publishing/type/object/channel';

/** First level of the publishing chain: goals, audiences, channels, frequency and metrics for a period. */
export type PublishingMediaPlan = {
	id: string;
	title: string;
	/** ISO date `YYYY-MM-DD`. */
	start: string;
	/** ISO date `YYYY-MM-DD`, inclusive. */
	end: string;
	goals: PublishingGoal[];
	audiences: PublishingAudience[];
	channels: PublishingChannel[];
};
