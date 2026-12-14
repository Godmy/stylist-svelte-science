import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_EDUCATION_GAGNE_NINE_EVENTS_ZONE } from '$stylist/education/const/array/gagne-nine-events-zone';

/** Gagné’s nine events of instruction on FlowLayout: The order of a lesson that helps learning stick. */
export interface RecipeGagneNineEvents extends ComputeIntersectAll<
	[SlotFrameworkEntries<(typeof TOKEN_EDUCATION_GAGNE_NINE_EVENTS_ZONE)[number]>]
> {}
