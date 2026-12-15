import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_COPYWRITING_OFFER_BUILDER_ZONE } from '$stylist/copywriting/const/array/offer-builder-zone';

/** Offer builder on MatrixLayout: Parts of an offer that is hard to refuse. */
export interface RecipeOfferBuilder extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_COPYWRITING_OFFER_BUILDER_ZONE)[number]>]
> {}
