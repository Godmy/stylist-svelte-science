import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_BRAND_MANAGEMENT_BRAND_ARCHETYPES_ZONE } from '$stylist/brand-management/const/array/brand-archetypes-zone';

/** Brand archetypes on MatrixLayout: Twelve archetypes grouped by the motivation they serve; highlight the chosen ones. */
export interface RecipeBrandArchetypes extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_BRAND_MANAGEMENT_BRAND_ARCHETYPES_ZONE)[number]>,
		{
			/** Zones to highlight, for example the chosen ones. */
			selected?: (typeof TOKEN_BRAND_MANAGEMENT_BRAND_ARCHETYPES_ZONE)[number][];
		}
	]
> {}
