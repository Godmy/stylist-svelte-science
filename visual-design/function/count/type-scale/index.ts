/** Modular type scale in px: one step below the base, the base and four heading steps above it. */
export function countTypeScale(values: Record<string, number>): Record<string, number> {
	const base = values.base ?? 0;
	const ratio = values.ratio ?? 0;
	return {
		small: base / ratio,
		body: base,
		h4: base * ratio,
		h3: base * ratio ** 2,
		h2: base * ratio ** 3,
		h1: base * ratio ** 4
	};
}
