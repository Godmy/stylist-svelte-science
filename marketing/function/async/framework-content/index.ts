import { resolveFrameworkContentLocale } from '$stylist/marketing/function/resolve/framework-content-locale';
import { transformFrameworkContentMarkdown } from '$stylist/marketing/function/transform/framework-content-markdown';
import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { FrameworkContent } from '$stylist/marketing/type/object/framework-content';
import type { FrameworkContentLibrary } from '$stylist/marketing/type/struct/framework-content-library';

/** Loads and parses the content of `family` in the best locale on disk; `undefined` if none. */
export async function loadFrameworkContent(options: {
	library: FrameworkContentLibrary;
	family: string;
	locale: LocaleCode;
	fallback?: LocaleCode;
}): Promise<FrameworkContent | undefined> {
	const { library, family, locale, fallback } = options;
	const meta = library.meta[family];
	const loaders = library.text[family] ?? {};
	const locales = Object.keys(loaders).sort();
	const used = resolveFrameworkContentLocale(locales, locale, fallback);
	if (!meta || !used) return undefined;
	const document = transformFrameworkContentMarkdown(await loaders[used]!());
	return { ...document, family, locale: used, locales, meta };
}
