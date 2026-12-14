import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_SALES_FUNNELS_FUNNEL_MAP_ZONE } from '$stylist/sales-funnels/const/array/funnel-map-zone';

/** Funnel map on FlowLayout: Stages from traffic to retention with their metrics. */
export interface RecipeFunnelMap extends ComputeIntersectAll<
	[
		SlotFrameworkEntries<(typeof TOKEN_SALES_FUNNELS_FUNNEL_MAP_ZONE)[number]>,
		{
			/** Metric or badge shown in each zone, for example a conversion rate. */
			values?: Partial<Record<(typeof TOKEN_SALES_FUNNELS_FUNNEL_MAP_ZONE)[number], string>>;
		}
	]
> {}
