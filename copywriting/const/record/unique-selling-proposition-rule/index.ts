import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_COPYWRITING_UNIQUE_SELLING_PROPOSITION_ZONE } from '$stylist/copywriting/const/array/unique-selling-proposition-zone';

/** Checks of the Unique selling proposition blocks: required blocks, length limits and stop words. */
export const COPYWRITING_UNIQUE_SELLING_PROPOSITION_RULE = {
	usp: {
		required: true,
		maxLength: 120
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_COPYWRITING_UNIQUE_SELLING_PROPOSITION_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
