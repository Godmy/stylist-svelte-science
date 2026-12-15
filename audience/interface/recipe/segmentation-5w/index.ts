import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_AUDIENCE_SEGMENTATION_5W_ZONE } from '$stylist/audience/const/array/segmentation-5w-zone';

/** 5W segmentation (Sherrington) on RadialLayout: A segment described by five questions: what, who, why, when and where. */
export interface RecipeSegmentation5w extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_AUDIENCE_SEGMENTATION_5W_ZONE)[number]>,
		{
			/** Title of the centre; the default centre name when omitted. */
			subject?: string;
		}
	]
> {}
