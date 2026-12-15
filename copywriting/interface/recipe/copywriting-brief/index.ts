import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_COPYWRITING_COPYWRITING_BRIEF_ZONE } from '$stylist/copywriting/const/array/copywriting-brief-zone';

/** Copywriting brief written block by block in StructuredTextEditor: Everything a writer needs before the first line. */
export interface RecipeCopywritingBrief extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkText<(typeof TOKEN_COPYWRITING_COPYWRITING_BRIEF_ZONE)[number]>]
> {}
