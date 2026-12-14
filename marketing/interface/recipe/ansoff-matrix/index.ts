import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_ANSOFF_ZONE } from '$stylist/marketing/const/array/ansoff-zone';

/** Ansoff product/market growth matrix. */
export interface RecipeAnsoffMatrix extends ComputeIntersectAll<
	[SlotFrameworkEntries<(typeof TOKEN_MARKETING_ANSOFF_ZONE)[number]>]
> {}
