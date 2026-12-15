import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { MarketingBuyerPersona } from '$stylist/marketing/type/object/buyer-persona';

/** Buyer personas as structured cards. */
export interface RecipeBuyerPersona extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			personas: MarketingBuyerPersona[];
			title?: string;
			description?: string;
			/** Columns at the widest breakpoint; 2 by default. */
			columns?: number;
			class?: string;
		}
	]
> {}
