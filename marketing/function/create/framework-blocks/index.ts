import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { LayoutFrameworkTone } from '$stylist/layout/type/alias/framework-tone';

/**
 * Layout blocks of a framework, one per zone in order: the title is the zone's message, the hint
 * its `<zone>Hint` message, the items the entries written into the zone.
 */
export function createMarketingFrameworkBlocks<TZone extends string>(
	zones: readonly TZone[],
	entries: Partial<Record<TZone, string[]>> | undefined,
	t: (key: NoInfer<TZone> | `${NoInfer<TZone>}Hint`) => string,
	tones: Partial<Record<NoInfer<TZone>, LayoutFrameworkTone>> = {}
): LayoutFrameworkBlock[] {
	return zones.map((zone) => ({
		id: zone,
		title: t(zone),
		hint: t(`${zone}Hint`),
		items: entries?.[zone] ?? [],
		tone: tones[zone]
	}));
}
