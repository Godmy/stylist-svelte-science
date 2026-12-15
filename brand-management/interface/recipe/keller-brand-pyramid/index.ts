import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_BRAND_MANAGEMENT_KELLER_BRAND_PYRAMID_ZONE } from '$stylist/brand-management/const/array/keller-brand-pyramid-zone';

/** Keller brand equity pyramid on PyramidLayout: From awareness at the base to resonance at the top. */
export interface RecipeKellerBrandPyramid extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_BRAND_MANAGEMENT_KELLER_BRAND_PYRAMID_ZONE)[number]>
	]
> {}
