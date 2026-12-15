import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_SWOT_ZONE } from '$stylist/marketing/const/array/swot-zone';

/** SWOT analysis in a 2×2 matrix: internal/external rows, helpful/harmful columns. */
export interface RecipeSwotAnalysis extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_MARKETING_SWOT_ZONE)[number]>]
> {}
