import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_COPYWRITING_ODC_FORMULA_ZONE } from '$stylist/copywriting/const/array/odc-formula-zone';

/** ODC formula written block by block in StructuredTextEditor: Offer, deadline, call to action. */
export interface RecipeOdcFormula extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkText<(typeof TOKEN_COPYWRITING_ODC_FORMULA_ZONE)[number]>]
> {}
