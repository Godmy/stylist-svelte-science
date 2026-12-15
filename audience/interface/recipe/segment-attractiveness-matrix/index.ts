import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_AUDIENCE_SEGMENT_ATTRACTIVENESS_MATRIX_ZONE } from '$stylist/audience/const/array/segment-attractiveness-matrix-zone';

/** Segment attractiveness matrix on MatrixLayout: Segments placed by their attractiveness and by our ability to win them (GE–McKinsey grid). */
export interface RecipeSegmentAttractivenessMatrix extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_AUDIENCE_SEGMENT_ATTRACTIVENESS_MATRIX_ZONE)[number]>
	]
> {}
