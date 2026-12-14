import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_COPYWRITING_COPYWRITING_BRIEF_ZONE } from '$stylist/copywriting/const/array/copywriting-brief-zone';

/** Checks of the Copywriting brief blocks: required blocks, length limits and stop words. */
export const COPYWRITING_COPYWRITING_BRIEF_RULE = {
	product: {
		required: true
	},
	goal: {
		required: true
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_COPYWRITING_COPYWRITING_BRIEF_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
