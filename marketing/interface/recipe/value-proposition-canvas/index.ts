import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_VALUE_PROPOSITION_ZONE } from '$stylist/marketing/const/array/value-proposition-zone';

/** Value Proposition Canvas: value map beside the customer profile. */
export interface RecipeValuePropositionCanvas extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_MARKETING_VALUE_PROPOSITION_ZONE)[number]>
	]
> {}
