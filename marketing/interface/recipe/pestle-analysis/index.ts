import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_PESTLE_ZONE } from '$stylist/marketing/const/array/pestle-zone';

/** PESTLE factors in a 3×2 matrix. */
export interface RecipePestleAnalysis extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_MARKETING_PESTLE_ZONE)[number]>]
> {}
