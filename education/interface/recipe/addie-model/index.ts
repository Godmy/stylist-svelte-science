import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_EDUCATION_ADDIE_MODEL_ZONE } from '$stylist/education/const/array/addie-model-zone';

/** ADDIE model on FlowLayout: Five phases of instructional design. */
export interface RecipeAddieModel extends ComputeIntersectAll<
	[SlotFrameworkEntries<(typeof TOKEN_EDUCATION_ADDIE_MODEL_ZONE)[number]>]
> {}
