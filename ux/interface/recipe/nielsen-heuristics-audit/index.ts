import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkScores } from '$stylist/marketing/interface/slot/framework-scores';
import type { TOKEN_UX_NIELSEN_HEURISTICS_AUDIT_ZONE } from '$stylist/ux/const/array/nielsen-heuristics-audit-zone';

/** Nielsen heuristics audit on ScaleLayout, scores from 0 to 5: Rate the interface from 1 (violated) to 5 (fully met). */
export interface RecipeNielsenHeuristicsAudit extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkScores<(typeof TOKEN_UX_NIELSEN_HEURISTICS_AUDIT_ZONE)[number]>]
> {}
