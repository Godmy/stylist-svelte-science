import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_ANSOFF_ZONE } from '$stylist/marketing/const/array/ansoff-zone';

/** Ansoff product/market growth matrix. */
export interface RecipeAnsoffMatrix extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_MARKETING_ANSOFF_ZONE)[number]>]
> {}
