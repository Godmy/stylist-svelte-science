import type { TokenAudienceCustomerJourneyRow } from '$stylist/audience/type/alias/customer-journey-row';

/** A stage of Customer journey map: entries of every row and the customer's mood at this stage. */
export type AudienceCustomerJourneyStage = {
	id: string;
	title: string;
	/** Mood from -2 (frustrated) to 2 (delighted), shown on the emotions row. */
	mood?: number;
} & Partial<Record<TokenAudienceCustomerJourneyRow, string[]>>;
