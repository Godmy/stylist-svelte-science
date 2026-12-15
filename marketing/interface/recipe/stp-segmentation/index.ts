import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_STP_ZONE } from '$stylist/marketing/const/array/stp-zone';

/** Segmentation, targeting and positioning as a sequence. */
export interface RecipeStpSegmentation extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_MARKETING_STP_ZONE)[number]>]
> {
	/** Row (default) or column of steps. */
	direction?: 'row' | 'column';
}
