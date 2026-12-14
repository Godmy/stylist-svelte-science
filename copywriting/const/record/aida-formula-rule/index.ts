import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_COPYWRITING_AIDA_FORMULA_ZONE } from '$stylist/copywriting/const/array/aida-formula-zone';

/** Checks of the AIDA formula blocks: required blocks, length limits and stop words. */
export const COPYWRITING_AIDA_FORMULA_RULE = {
	attention: {
		required: true,
		maxLength: 90
	},
	action: {
		required: true
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_COPYWRITING_AIDA_FORMULA_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
