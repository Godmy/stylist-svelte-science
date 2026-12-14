import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_VISUAL_DESIGN_MOODBOARD_ZONE } from '$stylist/visual-design/const/array/moodboard-zone';

/** Moodboard on MatrixLayout: References that set the visual direction. */
export interface RecipeMoodboard extends ComputeIntersectAll<
	[SlotFrameworkEntries<(typeof TOKEN_VISUAL_DESIGN_MOODBOARD_ZONE)[number]>]
> {}
