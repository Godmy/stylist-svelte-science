import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_MARKETING_LEAN_CANVAS_ZONE } from '$stylist/marketing/const/array/lean-canvas-zone';

/** Lean Canvas with its nine boxes. */
export interface RecipeLeanCanvas extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_MARKETING_LEAN_CANVAS_ZONE)[number]>]
> {}
