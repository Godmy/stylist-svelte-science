import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { FrameworkContentMeta } from '$stylist/marketing/type/object/framework-content-meta';

/**
 * Content of one domain as the file system holds it: facts by family and, by family and
 * locale, loaders of the Markdown text. Built by `createFrameworkContentLibrary`.
 */
export type FrameworkContentLibrary = {
	readonly domain: string;
	readonly meta: Readonly<Record<string, FrameworkContentMeta>>;
	readonly text: Readonly<Record<string, Readonly<Record<LocaleCode, () => Promise<string>>>>>;
};
