/** Zone labels by zone id for a framework's example values: `{ strengths: t('strengths') }`. */
export function createFrameworkLabelRecord<TZone extends string>(
	zones: readonly TZone[],
	t: (key: TZone) => string
): Record<TZone, string> {
	return Object.fromEntries(zones.map((zone) => [zone, t(zone)])) as Record<TZone, string>;
}
