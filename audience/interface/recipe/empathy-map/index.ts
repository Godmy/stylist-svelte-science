import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_AUDIENCE_EMPATHY_MAP_ZONE } from '$stylist/audience/const/array/empathy-map-zone';

/** Empathy map on MatrixLayout: What a person thinks, feels, sees, hears, says and does, and the pains and gains that follow. */
export interface RecipeEmpathyMap extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_AUDIENCE_EMPATHY_MAP_ZONE)[number]>]
> {}
