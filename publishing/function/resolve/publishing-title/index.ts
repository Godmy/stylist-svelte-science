/**
 * Title of an entry by id: the entry of `list` when present, else `fallback(id)` (for example a
 * typical topic from messages), else the id itself; an empty string without an id.
 */
export function resolvePublishingTitle(
	id: string | undefined,
	list: readonly { id: string; title: string }[] | undefined,
	fallback?: (id: string) => string | undefined
): string {
	if (!id) return '';
	return list?.find((entry) => entry.id === id)?.title ?? fallback?.(id) ?? id;
}
