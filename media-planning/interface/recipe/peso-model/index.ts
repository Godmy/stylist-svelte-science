import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MEDIA_PLANNING_PESO_MODEL_ZONE } from '$stylist/media-planning/const/array/peso-model-zone';

/** PESO model on MatrixLayout: Paid, earned, shared and owned media. */
export interface RecipePesoModel extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_MEDIA_PLANNING_PESO_MODEL_ZONE)[number]>]
> {}
