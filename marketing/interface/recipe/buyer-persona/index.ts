import type { MarketingBuyerPersona } from '$stylist/marketing/type/object/buyer-persona';

/** Buyer personas as structured cards. */
export interface RecipeBuyerPersona {
	personas: MarketingBuyerPersona[];
	title?: string;
	description?: string;
	/** Columns at the widest breakpoint; 2 by default. */
	columns?: number;
	class?: string;
}
