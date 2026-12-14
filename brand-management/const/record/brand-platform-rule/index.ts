import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_BRAND_MANAGEMENT_BRAND_PLATFORM_ZONE } from '$stylist/brand-management/const/array/brand-platform-zone';

/** Checks of the Brand platform blocks: required blocks, length limits and stop words. */
export const BRAND_MANAGEMENT_BRAND_PLATFORM_RULE = {
	mission: {
		required: true
	},
	essence: {
		required: true,
		maxLength: 40
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_BRAND_MANAGEMENT_BRAND_PLATFORM_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
