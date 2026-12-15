import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_COPYWRITING_LEAD_TYPES_ZONE } from '$stylist/copywriting/const/array/lead-types-zone';

/** Lead types on MatrixLayout: Six ways to open a sales text, from direct to indirect. */
export interface RecipeLeadTypes extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_COPYWRITING_LEAD_TYPES_ZONE)[number]>,
		{
			/** Zones to highlight, for example the chosen ones. */
			selected?: (typeof TOKEN_COPYWRITING_LEAD_TYPES_ZONE)[number][];
		}
	]
> {}
