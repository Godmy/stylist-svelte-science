import type { TokenPublishingPeriod } from '$stylist/publishing/type/alias/period';

/** How often a channel publishes: `count` times per `per`. */
export type PublishingFrequency = {
	count: number;
	per: TokenPublishingPeriod;
};
