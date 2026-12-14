import { describe, expect, it } from 'vitest';
import { countFunnelUnitEconomics } from '$stylist/sales-funnels/function/count/funnel-unit-economics';

describe('countFunnelUnitEconomics', () => {
	it('walks the funnel from traffic to ROMI', () => {
		const result = countFunnelUnitEconomics({
			visitors: 10000,
			leadRate: 5,
			saleRate: 10,
			averageCheck: 5000,
			margin: 60,
			budget: 100000
		});
		expect(result).toEqual({
			leads: 500,
			sales: 50,
			revenue: 250000,
			grossProfit: 150000,
			cac: 2000,
			romi: 50
		});
	});

	it('gives Infinity for a customer cost without sales', () => {
		expect(countFunnelUnitEconomics({ visitors: 0, budget: 1 }).cac).toBe(Infinity);
	});
});
