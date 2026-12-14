import { resolveBcgQuadrant } from '$stylist/marketing/function/resolve/bcg-quadrant';
import type { MarketingBcgProduct } from '$stylist/marketing/type/object/bcg-product';
import type { TOKEN_MARKETING_BCG_ZONE } from '$stylist/marketing/const/array/bcg-zone';

/**
 * Entries of the BCG quadrants: written entries first, then every product placed into its
 * quadrant as `name · share×, growth%`.
 */
export function mergeBcgEntries(
	entries: Partial<Record<(typeof TOKEN_MARKETING_BCG_ZONE)[number], string[]>> | undefined,
	products: readonly MarketingBcgProduct[],
	shareThreshold = 1,
	growthThreshold = 10
): Partial<Record<(typeof TOKEN_MARKETING_BCG_ZONE)[number], string[]>> {
	const result: Partial<Record<(typeof TOKEN_MARKETING_BCG_ZONE)[number], string[]>> = {};
	for (const [zone, items] of Object.entries(entries ?? {}))
		result[zone as (typeof TOKEN_MARKETING_BCG_ZONE)[number]] = [...(items ?? [])];
	for (const product of products) {
		const zone = resolveBcgQuadrant(product, shareThreshold, growthThreshold);
		(result[zone] ??= []).push(`${product.name} · ${product.share}×, ${product.growth}%`);
	}
	return result;
}
