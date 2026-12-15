import { resolveFrameworkContentStatus } from '$stylist/marketing/function/resolve/framework-content-status';
import type { FrameworkContentEntry } from '$stylist/marketing/type/object/framework-content-entry';
import type { FrameworkContentLibrary } from '$stylist/marketing/type/struct/framework-content-library';

/** Index of a domain's content, sorted by family, with the status effective on `today`. */
export function createFrameworkContentIndex(
	library: FrameworkContentLibrary,
	today?: string
): FrameworkContentEntry[] {
	return Object.entries(library.meta)
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([family, meta]) => ({
			family,
			meta,
			status: resolveFrameworkContentStatus(meta, today),
			locales: Object.keys(library.text[family] ?? {}).sort()
		}));
}
