import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_COPYWRITING_SALES_PAGE_STRUCTURE_ZONE } from '$stylist/copywriting/const/array/sales-page-structure-zone';

/** Sales page structure on FlowLayout: Blocks of a long sales page in reading order. */
export interface RecipeSalesPageStructure extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_COPYWRITING_SALES_PAGE_STRUCTURE_ZONE)[number]>
	]
> {}
