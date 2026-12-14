import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_COPYWRITING_FAB_FORMULA_ZONE } from '$stylist/copywriting/const/array/fab-formula-zone';

/** Checks of the FAB formula blocks: required blocks, length limits and stop words. */
export const COPYWRITING_FAB_FORMULA_RULE = {
	benefits: {
		required: true
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_COPYWRITING_FAB_FORMULA_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
