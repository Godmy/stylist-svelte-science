/**
 * Funnel unit economics: leads and sales from traffic and conversion rates (in percent), revenue,
 * gross profit, customer acquisition cost and ROMI in percent. Division by zero gives Infinity/NaN.
 */
export function countFunnelUnitEconomics(values: Record<string, number>): Record<string, number> {
	const leads = ((values.visitors ?? 0) * (values.leadRate ?? 0)) / 100;
	const sales = (leads * (values.saleRate ?? 0)) / 100;
	const revenue = sales * (values.averageCheck ?? 0);
	const grossProfit = (revenue * (values.margin ?? 0)) / 100;
	const budget = values.budget ?? 0;
	return {
		leads,
		sales,
		revenue,
		grossProfit,
		cac: budget / sales,
		romi: ((grossProfit - budget) / budget) * 100
	};
}
