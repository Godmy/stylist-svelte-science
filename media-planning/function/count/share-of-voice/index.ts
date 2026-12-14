/** Share of voice in percent and excess share of voice in percentage points over the market share. */
export function countShareOfVoice(values: Record<string, number>): Record<string, number> {
	const sov = ((values.brandSpend ?? 0) / (values.marketSpend ?? 0)) * 100;
	return { sov, esov: sov - (values.marketShare ?? 0) };
}
