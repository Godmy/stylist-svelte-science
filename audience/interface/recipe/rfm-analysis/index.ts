import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_AUDIENCE_RFM_ANALYSIS_ZONE } from '$stylist/audience/const/array/rfm-analysis-zone';

/** RFM analysis on MatrixLayout: Customers grouped by recency, frequency and monetary value of purchases; highlight the segments to work with. */
export interface RecipeRfmAnalysis extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_AUDIENCE_RFM_ANALYSIS_ZONE)[number]>,
		{
			/** Metric or badge shown in each zone, for example a conversion rate. */
			values?: Partial<Record<(typeof TOKEN_AUDIENCE_RFM_ANALYSIS_ZONE)[number], string>>;
			/** Zones to highlight, for example the chosen ones. */
			selected?: (typeof TOKEN_AUDIENCE_RFM_ANALYSIS_ZONE)[number][];
		}
	]
> {}
