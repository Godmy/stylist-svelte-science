import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_CONTENT_MANAGEMENT_CONTENT_STRATEGY_QUAD_ZONE } from '$stylist/content-management/const/array/content-strategy-quad-zone';

/** Content strategy quad on MatrixLayout: Content components and people components around the core strategy. */
export interface RecipeContentStrategyQuad extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_CONTENT_MANAGEMENT_CONTENT_STRATEGY_QUAD_ZONE)[number]>
	]
> {}
