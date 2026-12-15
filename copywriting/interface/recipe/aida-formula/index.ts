import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_COPYWRITING_AIDA_FORMULA_ZONE } from '$stylist/copywriting/const/array/aida-formula-zone';

/** AIDA formula written block by block in StructuredTextEditor: Attention, interest, desire, action. */
export interface RecipeAidaFormula extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkText<(typeof TOKEN_COPYWRITING_AIDA_FORMULA_ZONE)[number]>]
> {}
