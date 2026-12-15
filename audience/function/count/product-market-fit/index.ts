/**
 * Sean Ellis product-market fit survey: answers of people who still use the product (very, somewhat
 * and not disappointed; `noLonger` is left out), the shares of “very” and “not disappointed” in
 * percent and the margin of the “very disappointed” share over the 40% benchmark in points.
 */
export function countProductMarketFit(values: Record<string, number>): Record<string, number> {
	const very = values.very ?? 0;
	const responses = very + (values.somewhat ?? 0) + (values.not ?? 0);
	const veryShare = (very / responses) * 100;
	return {
		responses,
		veryShare,
		notShare: ((values.not ?? 0) / responses) * 100,
		margin: veryShare - 40
	};
}
