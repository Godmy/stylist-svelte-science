import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_COPYWRITING_BAB_FORMULA_ZONE } from '$stylist/copywriting/const/array/bab-formula-zone';

/** BAB formula written block by block in StructuredTextEditor: Before, after, bridge. */
export interface RecipeBabFormula extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkText<(typeof TOKEN_COPYWRITING_BAB_FORMULA_ZONE)[number]>]
> {}
