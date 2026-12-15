import type { TokenAudienceSegmentProductFit } from '$stylist/audience/type/alias/segment-product-fit';

/** A cell of Segment × product matrix: how the product fits the segment, notes and a metric. */
export type AudienceSegmentProductCell = {
	/** `none` when omitted. */
	fit?: TokenAudienceSegmentProductFit;
	/** Notes: the job the product does for the segment, the offer, the argument. */
	items?: string[];
	/** Short metric such as revenue share or conversion, for example `42%`. */
	value?: string;
};
