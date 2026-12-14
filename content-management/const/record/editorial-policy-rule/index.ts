import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_CONTENT_MANAGEMENT_EDITORIAL_POLICY_ZONE } from '$stylist/content-management/const/array/editorial-policy-zone';

/** Checks of the Editorial policy blocks: required blocks, length limits and stop words. */
export const CONTENT_MANAGEMENT_EDITORIAL_POLICY_RULE = {
	mission: {
		required: true
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_CONTENT_MANAGEMENT_EDITORIAL_POLICY_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
