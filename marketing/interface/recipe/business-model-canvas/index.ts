import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_BUSINESS_MODEL_ZONE } from '$stylist/marketing/const/array/business-model-zone';

/** Business Model Canvas with its nine building blocks. */
export interface RecipeBusinessModelCanvas extends ComputeIntersectAll<
	[SlotFrameworkEntries<(typeof TOKEN_MARKETING_BUSINESS_MODEL_ZONE)[number]>]
> {}
