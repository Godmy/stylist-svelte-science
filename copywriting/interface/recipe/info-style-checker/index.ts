import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_COPYWRITING_INFO_STYLE_CHECKER_ZONE } from '$stylist/copywriting/const/array/info-style-checker-zone';

/** Info-style checker written block by block in StructuredTextEditor: Finds empty words that weaken a text. */
export interface RecipeInfoStyleChecker extends ComputeIntersectAll<
	[SlotFrameworkText<(typeof TOKEN_COPYWRITING_INFO_STYLE_CHECKER_ZONE)[number]>]
> {}
