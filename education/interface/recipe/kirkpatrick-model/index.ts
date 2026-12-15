import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_EDUCATION_KIRKPATRICK_MODEL_ZONE } from '$stylist/education/const/array/kirkpatrick-model-zone';

/** Kirkpatrick model on PyramidLayout: Four levels of training evaluation, results on top. */
export interface RecipeKirkpatrickModel extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_EDUCATION_KIRKPATRICK_MODEL_ZONE)[number]>
	]
> {}
