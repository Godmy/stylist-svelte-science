import type { TOKEN_PUBLISHING_TOPIC } from '$stylist/publishing/const/array/publishing-topic';

/** Typical topics of a content plan; a plan may define its own; see TOKEN_PUBLISHING_TOPIC. */
export type TokenPublishingTopic = (typeof TOKEN_PUBLISHING_TOPIC)[number];
