import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';

/**
 * StructuredTextEditor blocks of a text formula (AIDA, PAS, a brief), one per zone in order: the
 * title is the zone's message, the hint its `<zone>Hint` message, the checks come from `rules`.
 */
export function createFrameworkTextBlocks<TZone extends string>(
	zones: readonly TZone[],
	t: (key: NoInfer<TZone> | `${NoInfer<TZone>}Hint`) => string,
	rules: Partial<Record<NoInfer<TZone>, Omit<InputStructuredTextBlock, 'id' | 'title'>>> = {}
): InputStructuredTextBlock[] {
	return zones.map((zone) => ({
		hint: t(`${zone}Hint`),
		...rules[zone],
		id: zone,
		title: t(zone)
	}));
}
