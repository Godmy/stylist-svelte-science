import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_BRAND_MANAGEMENT_BRAND_WHEEL_ZONE } from '$stylist/brand-management/const/array/brand-wheel-zone';

/** Brand wheel on RadialLayout: From tangible attributes to the brand essence. */
export interface RecipeBrandWheel extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_BRAND_MANAGEMENT_BRAND_WHEEL_ZONE)[number]>,
		{
			/** Title of the centre; the default centre name when omitted. */
			subject?: string;
		}
	]
> {}
