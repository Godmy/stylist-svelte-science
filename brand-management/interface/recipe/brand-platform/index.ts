import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_BRAND_MANAGEMENT_BRAND_PLATFORM_ZONE } from '$stylist/brand-management/const/array/brand-platform-zone';

/** Brand platform written block by block in StructuredTextEditor: The core statements every brand decision follows. */
export interface RecipeBrandPlatform extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkText<(typeof TOKEN_BRAND_MANAGEMENT_BRAND_PLATFORM_ZONE)[number]>
	]
> {}
