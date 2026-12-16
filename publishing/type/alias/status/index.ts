import type { TOKEN_PUBLISHING_STATUS } from '$stylist/publishing/const/array/publishing-status';

/** Statuses of a content plan item and its publication, in workflow order; see TOKEN_PUBLISHING_STATUS. */
export type TokenPublishingStatus = (typeof TOKEN_PUBLISHING_STATUS)[number];
