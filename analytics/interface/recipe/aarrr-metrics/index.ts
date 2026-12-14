import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_ANALYTICS_AARRR_METRICS_ZONE } from '$stylist/analytics/const/array/aarrr-metrics-zone';

/** AARRR pirate metrics on FlowLayout: Acquisition, activation, retention, referral, revenue with their numbers. */
export interface RecipeAarrrMetrics extends ComputeIntersectAll<
	[
		SlotFrameworkEntries<(typeof TOKEN_ANALYTICS_AARRR_METRICS_ZONE)[number]>,
		{
			/** Metric or badge shown in each zone, for example a conversion rate. */
			values?: Partial<Record<(typeof TOKEN_ANALYTICS_AARRR_METRICS_ZONE)[number], string>>;
		}
	]
> {}
