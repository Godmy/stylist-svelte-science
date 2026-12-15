import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_COPYWRITING_PAS_FORMULA_ZONE } from '$stylist/copywriting/const/array/pas-formula-zone';

/** PAS formula written block by block in StructuredTextEditor: Problem, agitation, solution. */
export interface RecipePasFormula extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkText<(typeof TOKEN_COPYWRITING_PAS_FORMULA_ZONE)[number]>]
> {}
