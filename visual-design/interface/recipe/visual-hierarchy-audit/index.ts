import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkScores } from '$stylist/marketing/interface/slot/framework-scores';
import type { TOKEN_VISUAL_DESIGN_VISUAL_HIERARCHY_AUDIT_ZONE } from '$stylist/visual-design/const/array/visual-hierarchy-audit-zone';

/** Visual hierarchy audit on ScaleLayout, scores from 0 to 5: Rate the screen from 1 to 5 on each principle. */
export interface RecipeVisualHierarchyAudit extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkScores<(typeof TOKEN_VISUAL_DESIGN_VISUAL_HIERARCHY_AUDIT_ZONE)[number]>
	]
> {}
