import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_MIX_7P_ZONE } from '$stylist/marketing/const/array/marketing-mix-7p-zone';

/** 7P service marketing mix on a wheel around the service. */
export interface RecipeMarketingMix7p extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_MARKETING_MIX_7P_ZONE)[number]>]
> {
	/** Name of the service in the centre. */
	offer?: string;
}
