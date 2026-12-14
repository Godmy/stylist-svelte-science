import { describe, expect, it } from 'vitest';
import { countUnitEconomics } from '$stylist/analytics/function/count/unit-economics';
import { countAbTestPlan } from '$stylist/analytics/function/count/ab-test-plan';
import { createMetricFields } from '$stylist/analytics/function/create/metric-fields';
import { createMetricResults } from '$stylist/analytics/function/create/metric-results';
import { ANALYTICS_UNIT_ECONOMICS_METRIC } from '$stylist/analytics/const/preset/unit-economics-metric';

describe('analytics metrics', () => {
	it('counts subscription unit economics', () => {
		const result = countUnitEconomics({ arppu: 2000, margin: 70, churn: 5, cac: 8000 });
		expect(result.lifetime).toBe(20);
		expect(result.ltv).toBe(28000);
		expect(result.ltvCac).toBe(3.5);
		expect(result.payback).toBeCloseTo(5.714, 3);
		expect(countUnitEconomics({ arppu: 1, margin: 1, churn: 0, cac: 1 }).lifetime).toBe(Infinity);
	});

	it('plans an A/B test for 95% confidence and 80% power', () => {
		const plan = countAbTestPlan({ baseline: 5, mde: 10, dailyVisitors: 2000, variants: 2 });
		expect(plan.sample).toBeGreaterThan(31000);
		expect(plan.sample).toBeLessThan(31500);
		expect(plan.total).toBe(plan.sample * 2);
		expect(plan.days).toBe(Math.ceil(plan.total / 2000));
		expect(countAbTestPlan({ baseline: 5, mde: 0, dailyVisitors: 1, variants: 2 }).sample).toBe(
			Infinity
		);
	});

	it('labels preset inputs and outputs and applies initial values', () => {
		const t = (key: string) => `#${key}`;
		const fields = createMetricFields(ANALYTICS_UNIT_ECONOMICS_METRIC.fields, { churn: 2 }, t);
		expect(fields.map((field) => [field.label, field.value])).toEqual([
			['#arppu', 2000],
			['#margin', 70],
			['#churn', 2],
			['#cac', 8000]
		]);
		expect(createMetricResults(ANALYTICS_UNIT_ECONOMICS_METRIC.results, t)[0]).toMatchObject({
			id: 'ltv',
			label: '#ltv',
			format: 'money'
		});
	});
});
