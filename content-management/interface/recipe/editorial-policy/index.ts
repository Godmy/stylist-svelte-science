import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_CONTENT_MANAGEMENT_EDITORIAL_POLICY_ZONE } from '$stylist/content-management/const/array/editorial-policy-zone';

/** Editorial policy written block by block in StructuredTextEditor: Rules every author and editor follows. */
export interface RecipeEditorialPolicy extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkText<(typeof TOKEN_CONTENT_MANAGEMENT_EDITORIAL_POLICY_ZONE)[number]>
	]
> {}
