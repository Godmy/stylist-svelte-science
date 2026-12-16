import type { TOKEN_PUBLISHING_PERIOD } from '$stylist/publishing/const/array/publishing-period';

/** Periods of a channel frequency; see TOKEN_PUBLISHING_PERIOD. */
export type TokenPublishingPeriod = (typeof TOKEN_PUBLISHING_PERIOD)[number];
