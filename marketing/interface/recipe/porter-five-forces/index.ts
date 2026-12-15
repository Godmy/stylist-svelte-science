import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_PORTER_ZONE } from '$stylist/marketing/const/array/porter-zone';

/** Five forces around the industry rivalry, with optional intensity ratings. */
export interface RecipePorterFiveForces extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_MARKETING_PORTER_ZONE)[number]>]
> {
	/** Intensity of each force from 1 to 5; rated forces show a scale with the average. */
	intensity?: Partial<Record<(typeof TOKEN_MARKETING_PORTER_ZONE)[number], number>>;
}
