import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_COPYWRITING_UNIQUE_SELLING_PROPOSITION_ZONE } from '$stylist/copywriting/const/array/unique-selling-proposition-zone';

/** Unique selling proposition written block by block in StructuredTextEditor: One promise competitors cannot or do not make. */
export interface RecipeUniqueSellingProposition extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkText<(typeof TOKEN_COPYWRITING_UNIQUE_SELLING_PROPOSITION_ZONE)[number]>
	]
> {}
