import type { TokenPublishingChannelKind } from '$stylist/publishing/type/alias/channel-kind';
import type { PublishingFrequency } from '$stylist/publishing/type/object/frequency';

/** A channel of a media plan: where materials go, how often and what is measured there. */
export type PublishingChannel = {
	id: string;
	title: string;
	kind: TokenPublishingChannelKind;
	frequency?: PublishingFrequency;
	/** Metrics read in the channel, for example `views`, `clicks`. */
	metrics?: string[];
	/** Audiences reached through the channel, by id. */
	audiences?: string[];
};
