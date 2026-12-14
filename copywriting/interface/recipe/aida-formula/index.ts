import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_COPYWRITING_AIDA_FORMULA_ZONE } from '$stylist/copywriting/const/array/aida-formula-zone';

/** AIDA formula written block by block in StructuredTextEditor: Attention, interest, desire, action. */
export interface RecipeAidaFormula extends ComputeIntersectAll<
	[SlotFrameworkText<(typeof TOKEN_COPYWRITING_AIDA_FORMULA_ZONE)[number]>]
> {}
