import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { AudiencePainGainMapItem } from '$stylist/audience/type/object/pain-gain-map-item';

/** Pain and gain map by segment on CardsLayout: For each segment: jobs, pains, gains, objections and buying triggers side by side. */
export interface RecipePainGainMap extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			segments: AudiencePainGainMapItem[];
			/** Columns at the widest breakpoint; 2 by default. */
			columns?: number;
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
