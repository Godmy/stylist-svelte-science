/** Column grid in px: content width inside the margins, one column and a span of half the columns. */
export function countLayoutGrid(values: Record<string, number>): Record<string, number> {
	const columns = Math.max(1, Math.round(values.columns ?? 1));
	const gutter = values.gutter ?? 0;
	const content = (values.width ?? 0) - 2 * (values.margin ?? 0);
	const column = (content - gutter * (columns - 1)) / columns;
	const half = Math.max(1, Math.floor(columns / 2));
	return { content, column, span: column * half + gutter * (half - 1) };
}
