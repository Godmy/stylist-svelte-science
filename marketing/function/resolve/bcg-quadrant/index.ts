import type { MarketingBcgProduct } from '$stylist/marketing/type/object/bcg-product';
import type { TOKEN_MARKETING_BCG_ZONE } from '$stylist/marketing/const/array/bcg-zone';

/**
 * BCG quadrant of a product: share at or above `shareThreshold` is high, growth at or above
 * `growthThreshold` percent is high. Classic thresholds are a relative share of 1 and 10% growth.
 */
export function resolveBcgQuadrant(
	product: MarketingBcgProduct,
	shareThreshold = 1,
	growthThreshold = 10
): (typeof TOKEN_MARKETING_BCG_ZONE)[number] {
	const highShare = product.share >= shareThreshold;
	const highGrowth = product.growth >= growthThreshold;
	if (highGrowth) return highShare ? 'star' : 'question';
	return highShare ? 'cow' : 'dog';
}
