import type { TOKEN_AUDIENCE_SEGMENT_PRODUCT_MATRIX_ZONE } from '$stylist/audience/const/array/segment-product-matrix-zone';

/** Fit of a product to a segment; see TOKEN_AUDIENCE_SEGMENT_PRODUCT_MATRIX_ZONE. */
export type TokenAudienceSegmentProductFit =
	(typeof TOKEN_AUDIENCE_SEGMENT_PRODUCT_MATRIX_ZONE)[number];
