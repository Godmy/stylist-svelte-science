/** A buyer persona: who the customer is, what they want, what hurts and what stops them. */
export type MarketingBuyerPersona = {
	id: string;
	name: string;
	role?: string;
	demographics?: string;
	goals?: string[];
	pains?: string[];
	channels?: string[];
	objections?: string[];
	quote?: string;
};
