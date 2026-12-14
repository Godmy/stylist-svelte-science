import type { LayoutFrameworkScore } from '$stylist/layout/type/object/framework-score';

/**
 * ScaleLayout items of an audit, one per zone in order: the label is the zone's message, the hint
 * its `<zone>Hint` message, the value the score given for the zone (0 when unrated).
 */
export function createFrameworkScores<TZone extends string>(
	zones: readonly TZone[],
	scores: Partial<Record<TZone, number>> | undefined,
	t: (key: NoInfer<TZone> | `${NoInfer<TZone>}Hint`) => string
): LayoutFrameworkScore[] {
	return zones.map((zone) => ({
		id: zone,
		label: t(zone),
		hint: t(`${zone}Hint`),
		value: scores?.[zone] ?? 0
	}));
}
