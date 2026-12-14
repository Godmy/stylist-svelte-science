/** Localized names of the zones in order, for example the columns of a kanban board. */
export function createFrameworkLabels<TZone extends string>(
	zones: readonly TZone[],
	t: (key: NoInfer<TZone>) => string
): string[] {
	return zones.map((zone) => t(zone));
}
