import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_BRAND_MANAGEMENT_BRANDBOOK_ZONE } from '$stylist/brand-management/const/array/brandbook-zone';

/** Brandbook on MatrixLayout: Sections of the brand guidelines. */
export interface RecipeBrandbook extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_BRAND_MANAGEMENT_BRANDBOOK_ZONE)[number]>]
> {}
