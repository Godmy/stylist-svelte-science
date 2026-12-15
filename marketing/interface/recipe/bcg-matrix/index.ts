import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_BCG_ZONE } from '$stylist/marketing/const/array/bcg-zone';
import type { MarketingBcgProduct } from '$stylist/marketing/type/object/bcg-product';

/** BCG growth-share matrix; products are placed into quadrants by their share and growth. */
export interface RecipeBcgMatrix extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_MARKETING_BCG_ZONE)[number]>]
> {
	/** Products placed by `share` and `growth`. */
	products?: MarketingBcgProduct[];
	/** Relative share from which a product counts as high share; 1 by default. */
	shareThreshold?: number;
	/** Market growth in percent from which growth counts as high; 10 by default. */
	growthThreshold?: number;
}
