import type { LayoutFrameworkTone } from '$stylist/layout/type/alias/framework-tone';

/** Tones that highlight the selected zones, for example the chosen archetype or strategy. */
export function createSelectionTones(
	selected: readonly string[] | undefined,
	tone: LayoutFrameworkTone = 'accent'
): Record<string, LayoutFrameworkTone> {
	return Object.fromEntries((selected ?? []).map((zone) => [zone, tone]));
}
