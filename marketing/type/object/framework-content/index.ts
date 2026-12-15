import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { FrameworkContentDocument } from '$stylist/marketing/type/object/framework-content-document';
import type { FrameworkContentMeta } from '$stylist/marketing/type/object/framework-content-meta';

/** Content of one component in one language: its parsed text, facts and the locales on disk. */
export type FrameworkContent = FrameworkContentDocument & {
	readonly family: string;
	readonly locale: LocaleCode;
	readonly locales: readonly LocaleCode[];
	readonly meta: FrameworkContentMeta;
};
