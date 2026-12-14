import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_COPYWRITING_ODC_FORMULA_ZONE } from '$stylist/copywriting/const/array/odc-formula-zone';

/** Checks of the ODC formula blocks: required blocks, length limits and stop words. */
export const COPYWRITING_ODC_FORMULA_RULE = {
	offer: {
		required: true
	},
	call: {
		required: true,
		maxLength: 60
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_COPYWRITING_ODC_FORMULA_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
