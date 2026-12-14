import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_COPYWRITING_PAS_FORMULA_ZONE } from '$stylist/copywriting/const/array/pas-formula-zone';

/** Checks of the PAS formula blocks: required blocks, length limits and stop words. */
export const COPYWRITING_PAS_FORMULA_RULE = {
	problem: {
		required: true
	},
	solution: {
		required: true
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_COPYWRITING_PAS_FORMULA_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
