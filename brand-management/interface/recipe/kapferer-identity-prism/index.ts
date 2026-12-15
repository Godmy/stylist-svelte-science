import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_BRAND_MANAGEMENT_KAPFERER_IDENTITY_PRISM_ZONE } from '$stylist/brand-management/const/array/kapferer-identity-prism-zone';

/** Kapferer brand identity prism on RadialLayout: Six facets between the sender and the receiver of the brand. */
export interface RecipeKapfererIdentityPrism extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_BRAND_MANAGEMENT_KAPFERER_IDENTITY_PRISM_ZONE)[number]>,
		{
			/** Title of the centre; the default centre name when omitted. */
			subject?: string;
		}
	]
> {}
