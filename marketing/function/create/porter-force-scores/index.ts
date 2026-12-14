import type { LayoutFrameworkScore } from '$stylist/layout/type/object/framework-score';
import type { TOKEN_MARKETING_PORTER_ZONE } from '$stylist/marketing/const/array/porter-zone';

/** ScaleLayout items of the rated forces, in the order of the zones; unrated forces are left out. */
export function createPorterForceScores(
	zones: readonly (typeof TOKEN_MARKETING_PORTER_ZONE)[number][],
	intensity: Partial<Record<(typeof TOKEN_MARKETING_PORTER_ZONE)[number], number>>,
	title: (zone: (typeof TOKEN_MARKETING_PORTER_ZONE)[number]) => string
): LayoutFrameworkScore[] {
	return zones
		.filter((zone) => intensity[zone] !== undefined)
		.map((zone) => ({ id: zone, label: title(zone), value: intensity[zone] ?? 0 }));
}
