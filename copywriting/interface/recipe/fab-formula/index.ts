import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_COPYWRITING_FAB_FORMULA_ZONE } from '$stylist/copywriting/const/array/fab-formula-zone';

/** FAB formula written block by block in StructuredTextEditor: Features, advantages, benefits. */
export interface RecipeFabFormula extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkText<(typeof TOKEN_COPYWRITING_FAB_FORMULA_ZONE)[number]>]
> {}
