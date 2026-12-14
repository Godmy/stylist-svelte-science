/** CPM, CPP, CPC, CPA from the cost and the delivered impressions, GRP, clicks and actions; CTR and CR in percent. */
export function countCostMetrics(values: Record<string, number>): Record<string, number> {
	const cost = values.cost ?? 0;
	const impressions = values.impressions ?? 0;
	const clicks = values.clicks ?? 0;
	const conversions = values.conversions ?? 0;
	return {
		cpm: (cost / impressions) * 1000,
		cpp: cost / (values.grp ?? 0),
		cpc: cost / clicks,
		cpa: cost / conversions,
		ctr: (clicks / impressions) * 100,
		cr: (conversions / clicks) * 100
	};
}
