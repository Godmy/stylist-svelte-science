import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_CONTENT_MANAGEMENT_CONTENT_MATRIX_ZONE } from '$stylist/content-management/const/array/content-matrix-zone';

/** Content marketing matrix on MatrixLayout: Content by its appeal and by the stage it serves. */
export interface RecipeContentMatrix extends ComputeIntersectAll<
	[SlotFrameworkEntries<(typeof TOKEN_CONTENT_MANAGEMENT_CONTENT_MATRIX_ZONE)[number]>]
> {}
