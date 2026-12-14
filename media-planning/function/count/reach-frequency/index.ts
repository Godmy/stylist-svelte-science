/** Reach in percent of the target population, average frequency per reached person and GRP. */
export function countReachFrequency(values: Record<string, number>): Record<string, number> {
	const reach = ((values.reached ?? 0) / (values.population ?? 0)) * 100;
	const frequency = (values.impressions ?? 0) / (values.reached ?? 0);
	return { reach, frequency, grp: reach * frequency };
}
