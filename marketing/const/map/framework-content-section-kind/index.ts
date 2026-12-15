import type { TokenFrameworkContentKind } from '$stylist/marketing/type/alias/framework-content-kind';
import type { TokenFrameworkContentSection } from '$stylist/marketing/type/alias/framework-content-section';

/** Kind of every standard content section. */
export const FRAMEWORK_CONTENT_SECTION_KIND = {
	use: 'reference',
	limits: 'reference',
	steps: 'practice',
	example: 'practice',
	checklist: 'practice'
} as const satisfies Record<TokenFrameworkContentSection, TokenFrameworkContentKind>;
