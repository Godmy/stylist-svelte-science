import type { TOKEN_PUBLISHING_TYPE } from '$stylist/publishing/const/array/publishing-type';

/** Types of a publication: why and how long it stays relevant; independent of its topic and format; see TOKEN_PUBLISHING_TYPE. */
export type TokenPublishingType = (typeof TOKEN_PUBLISHING_TYPE)[number];
