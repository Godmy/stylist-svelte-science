import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_EDUCATION_SAM_MODEL_ZONE } from '$stylist/education/const/array/sam-model-zone';

/** SAM model on FlowLayout: Successive approximation: short iterations instead of one long pass. */
export interface RecipeSamModel extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_EDUCATION_SAM_MODEL_ZONE)[number]>]
> {}
