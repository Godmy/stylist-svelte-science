import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkScores } from '$stylist/marketing/interface/slot/framework-scores';
import type { TOKEN_CONTENT_MANAGEMENT_CONTENT_AUDIT_ZONE } from '$stylist/content-management/const/array/content-audit-zone';

/** Content audit on ScaleLayout, scores from 0 to 5: Rate a page or a piece from 1 to 5 on each criterion. */
export interface RecipeContentAudit extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkScores<(typeof TOKEN_CONTENT_MANAGEMENT_CONTENT_AUDIT_ZONE)[number]>
	]
> {}
