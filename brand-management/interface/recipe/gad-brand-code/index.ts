import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_BRAND_MANAGEMENT_GAD_BRAND_CODE_ZONE } from '$stylist/brand-management/const/array/gad-brand-code-zone';

/** Brand code (Thomas Gad) on RadialLayout: Six elements that define the brand from the inside. */
export interface RecipeGadBrandCode extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_BRAND_MANAGEMENT_GAD_BRAND_CODE_ZONE)[number]>,
		{
			/** Title of the centre; the default centre name when omitted. */
			subject?: string;
		}
	]
> {}
