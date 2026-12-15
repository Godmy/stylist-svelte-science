import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkScores } from '$stylist/marketing/interface/slot/framework-scores';
import type { TOKEN_UX_WCAG_ACCESSIBILITY_AUDIT_ZONE } from '$stylist/ux/const/array/wcag-accessibility-audit-zone';

/** WCAG accessibility audit on ScaleLayout, scores from 0 to 5: Rate the four WCAG principles from 1 to 5. */
export interface RecipeWcagAccessibilityAudit extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkScores<(typeof TOKEN_UX_WCAG_ACCESSIBILITY_AUDIT_ZONE)[number]>]
> {}
