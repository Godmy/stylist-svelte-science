import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { TokenFrameworkContentStatus } from '$stylist/marketing/type/alias/framework-content-status';
import type { FrameworkContentMeta } from '$stylist/marketing/type/object/framework-content-meta';

/** Row of a domain's content index: facts, effective status and the locales on disk. */
export type FrameworkContentEntry = {
	readonly family: string;
	readonly meta: FrameworkContentMeta;
	readonly status: TokenFrameworkContentStatus;
	readonly locales: readonly LocaleCode[];
};
