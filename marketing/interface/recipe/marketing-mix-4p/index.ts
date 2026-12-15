import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_MIX_4P_ZONE } from '$stylist/marketing/const/array/marketing-mix-4p-zone';

/** 4P marketing mix on a wheel around the offer. */
export interface RecipeMarketingMix4p extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_MARKETING_MIX_4P_ZONE)[number]>]
> {
	/** Name of the offer in the centre. */
	offer?: string;
}
