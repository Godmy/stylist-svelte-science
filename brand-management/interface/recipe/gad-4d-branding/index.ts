import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_BRAND_MANAGEMENT_GAD_4D_BRANDING_ZONE } from '$stylist/brand-management/const/array/gad-4d-branding-zone';

/** 4D branding (Thomas Gad) on RadialLayout: The brand in four dimensions of the customer’s mind. */
export interface RecipeGad4dBranding extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_BRAND_MANAGEMENT_GAD_4D_BRANDING_ZONE)[number]>,
		{
			/** Title of the centre; the default centre name when omitted. */
			subject?: string;
		}
	]
> {}
