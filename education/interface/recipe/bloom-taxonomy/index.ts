import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_EDUCATION_BLOOM_TAXONOMY_ZONE } from '$stylist/education/const/array/bloom-taxonomy-zone';

/** Bloom’s taxonomy on PyramidLayout: Learning objectives from remembering at the base to creating at the top. */
export interface RecipeBloomTaxonomy extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_EDUCATION_BLOOM_TAXONOMY_ZONE)[number]>]
> {}
