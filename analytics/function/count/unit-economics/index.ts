/**
 * Subscription unit economics: lifetime in months from monthly churn (percent), LTV from monthly
 * revenue and gross margin (percent), LTV/CAC and CAC payback in months.
 */
export function countUnitEconomics(values: Record<string, number>): Record<string, number> {
	const contribution = ((values.arppu ?? 0) * (values.margin ?? 0)) / 100;
	const lifetime = 100 / (values.churn ?? 0);
	const ltv = contribution * lifetime;
	const cac = values.cac ?? 0;
	return { lifetime, ltv, ltvCac: ltv / cac, payback: cac / contribution };
}
