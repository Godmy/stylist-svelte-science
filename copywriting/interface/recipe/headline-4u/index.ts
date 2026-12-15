import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkScores } from '$stylist/marketing/interface/slot/framework-scores';
import type { TOKEN_COPYWRITING_HEADLINE_4U_ZONE } from '$stylist/copywriting/const/array/headline-4u-zone';

/** 4U headline test on ScaleLayout, scores from 0 to 4: Rate the headline from 1 to 4 on each U. */
export interface RecipeHeadline4u extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkScores<(typeof TOKEN_COPYWRITING_HEADLINE_4U_ZONE)[number]>]
> {}
