import type { TOKEN_PUBLISHING_CHANNEL_KIND } from '$stylist/publishing/const/array/publishing-channel-kind';

/** Kinds of publishing channels: where a material is placed; see TOKEN_PUBLISHING_CHANNEL_KIND. */
export type TokenPublishingChannelKind = (typeof TOKEN_PUBLISHING_CHANNEL_KIND)[number];
