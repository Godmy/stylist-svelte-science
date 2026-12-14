import { describe, expect, it } from 'vitest';
import { countReachFrequency } from '$stylist/media-planning/function/count/reach-frequency';
import { countRatings } from '$stylist/media-planning/function/count/ratings';
import { countCostMetrics } from '$stylist/media-planning/function/count/cost-metrics';
import { countShareOfVoice } from '$stylist/media-planning/function/count/share-of-voice';

describe('media planning metrics', () => {
	it('counts reach, frequency and GRP', () => {
		expect(
			countReachFrequency({ population: 1000000, reached: 400000, impressions: 1200000 })
		).toEqual({ reach: 40, frequency: 3, grp: 120 });
	});

	it('counts ratings, GRP, TRP and affinity', () => {
		const result = countRatings({
			universe: 1000000,
			audience: 50000,
			targetUniverse: 200000,
			targetAudience: 14000,
			insertions: 20
		});
		expect(result.rating).toBe(5);
		expect(result.targetRating).toBeCloseTo(7);
		expect(result.grp).toBe(100);
		expect(result.trp).toBeCloseTo(140);
		expect(result.affinity).toBeCloseTo(140);
	});

	it('counts cost metrics', () => {
		expect(
			countCostMetrics({
				cost: 500000,
				impressions: 2000000,
				grp: 150,
				clicks: 20000,
				conversions: 500
			})
		).toMatchObject({ cpm: 250, cpc: 25, cpa: 1000, ctr: 1, cr: 2.5 });
	});

	it('counts share of voice and its excess over market share', () => {
		expect(
			countShareOfVoice({ brandSpend: 2000000, marketSpend: 10000000, marketShare: 15 })
		).toEqual({ sov: 20, esov: 5 });
	});
});
