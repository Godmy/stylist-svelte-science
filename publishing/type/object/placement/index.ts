import type { TokenPublishingPlacementStatus } from '$stylist/publishing/type/alias/placement-status';

/**
 * Fourth level of the publishing chain: a version of a publication in one channel. One material
 * may have several placements with their own title and text.
 */
export type PublishingPlacement = {
	id: string;
	/** Publication id. */
	publication: string;
	/** Channel id of the media plan. */
	channel: string;
	/** Adapted title; the publication title when omitted. */
	title?: string;
	/** Adapted text for the channel. */
	text?: string;
	/** ISO date `YYYY-MM-DD` of the planned release. */
	scheduled?: string;
	/** ISO date `YYYY-MM-DD` of the actual release. */
	published?: string;
	url?: string;
	status: TokenPublishingPlacementStatus;
	/** Results by channel metric, for example `{ views: 1200 }`. */
	metrics?: Record<string, number>;
};
