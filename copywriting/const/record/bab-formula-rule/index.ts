import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_COPYWRITING_BAB_FORMULA_ZONE } from '$stylist/copywriting/const/array/bab-formula-zone';

/** Checks of the BAB formula blocks: required blocks, length limits and stop words. */
export const COPYWRITING_BAB_FORMULA_RULE = {
	bridge: {
		required: true
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_COPYWRITING_BAB_FORMULA_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
