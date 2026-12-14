/** Rating and target rating of one insertion (percent), GRP and TRP of the campaign and affinity (percent). */
export function countRatings(values: Record<string, number>): Record<string, number> {
	const rating = ((values.audience ?? 0) / (values.universe ?? 0)) * 100;
	const targetRating = ((values.targetAudience ?? 0) / (values.targetUniverse ?? 0)) * 100;
	const insertions = values.insertions ?? 0;
	return {
		rating,
		targetRating,
		grp: rating * insertions,
		trp: targetRating * insertions,
		affinity: (targetRating / rating) * 100
	};
}
