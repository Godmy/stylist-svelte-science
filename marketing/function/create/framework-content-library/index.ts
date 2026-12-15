import type { FrameworkContentLibrary } from '$stylist/marketing/type/struct/framework-content-library';
import type { FrameworkContentMeta } from '$stylist/marketing/type/object/framework-content-meta';

/**
 * Library of a domain from `import.meta.glob` results: facts from
 * `data/json/<family>-content/index.json`, text loaders from
 * `data/md/<family>-content-<locale>/index.md` (a lower-case BCP 47 tag: `en`, `pt-br`). The
 * locales of a family are the directories on disk; adding a language is adding a directory.
 */
export function createFrameworkContentLibrary(
	domain: string,
	meta: Readonly<Record<string, unknown>>,
	text: Readonly<Record<string, () => Promise<unknown>>>
): FrameworkContentLibrary {
	const metaByFamily: Record<string, FrameworkContentMeta> = {};
	for (const [path, value] of Object.entries(meta)) {
		const family = /\/data\/json\/([^/]+)-content\/index\.json$/.exec(path)?.[1];
		if (family) metaByFamily[family] = value as FrameworkContentMeta;
	}
	const textByFamily: Record<string, Record<string, () => Promise<string>>> = {};
	for (const [path, load] of Object.entries(text)) {
		const match = /\/data\/md\/([^/]+)-content-([a-z]{2,3}(?:-[a-z0-9]+)*)\/index\.md$/.exec(path);
		if (!match) continue;
		const locale = Intl.getCanonicalLocales(match[2]!)[0]!;
		(textByFamily[match[1]!] ??= {})[locale] = async () => String(await load());
	}
	return { domain, meta: metaByFamily, text: textByFamily };
}
