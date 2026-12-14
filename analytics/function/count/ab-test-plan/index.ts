/**
 * Sample size of a two-sided A/B test on conversion at 95% confidence and 80% power: visitors per
 * variant for the baseline rate and the relative minimum detectable effect (both in percent), the
 * total and the days at the given daily traffic.
 */
export function countAbTestPlan(values: Record<string, number>): Record<string, number> {
	const p1 = (values.baseline ?? 0) / 100;
	const p2 = p1 * (1 + (values.mde ?? 0) / 100);
	const z = 1.959964 + 0.841621;
	const sample = Math.ceil((z * z * (p1 * (1 - p1) + p2 * (1 - p2))) / (p2 - p1) ** 2);
	const total = sample * Math.max(1, Math.round(values.variants ?? 2));
	return { sample, total, days: Math.ceil(total / (values.dailyVisitors ?? 0)) };
}
