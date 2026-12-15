import type { TokenFrameworkContentStatus } from '$stylist/marketing/type/alias/framework-content-status';
import type { FrameworkContentMeta } from '$stylist/marketing/type/object/framework-content-meta';

/** Effective status on `today` (ISO date): any content past its `reviewAfter` is `outdated`. */
export function resolveFrameworkContentStatus(
	meta: FrameworkContentMeta,
	today: string = new Date().toISOString().slice(0, 10)
): TokenFrameworkContentStatus {
	return today > meta.reviewAfter ? 'outdated' : meta.status;
}
