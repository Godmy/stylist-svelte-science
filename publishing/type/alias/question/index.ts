import type { TOKEN_PUBLISHING_QUESTION } from '$stylist/publishing/const/array/publishing-question';

/** The five answers every publication needs: why, for whom, which topic, where and how it is measured; see TOKEN_PUBLISHING_QUESTION. */
export type TokenPublishingQuestion = (typeof TOKEN_PUBLISHING_QUESTION)[number];
