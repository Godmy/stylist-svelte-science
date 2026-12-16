import type { TOKEN_PUBLISHING_FORMAT } from '$stylist/publishing/const/array/publishing-format';

/** Formats of a publication: how the material is made; independent of its topic and type; see TOKEN_PUBLISHING_FORMAT. */
export type TokenPublishingFormat = (typeof TOKEN_PUBLISHING_FORMAT)[number];
