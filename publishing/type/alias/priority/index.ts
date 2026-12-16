import type { TOKEN_PUBLISHING_PRIORITY } from '$stylist/publishing/const/array/publishing-priority';

/** Priorities of an idea in the topic queue, highest first; see TOKEN_PUBLISHING_PRIORITY. */
export type TokenPublishingPriority = (typeof TOKEN_PUBLISHING_PRIORITY)[number];
