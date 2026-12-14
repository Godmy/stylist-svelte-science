import { describe, expect, it } from 'vitest';
import { countTypeScale } from '$stylist/visual-design/function/count/type-scale';
import { countLayoutGrid } from '$stylist/visual-design/function/count/layout-grid';

describe('visual design metrics', () => {
	it('builds a modular type scale', () => {
		const scale = countTypeScale({ base: 16, ratio: 1.25 });
		expect(scale.small).toBeCloseTo(12.8);
		expect(scale.h4).toBe(20);
		expect(scale.h1).toBeCloseTo(39.0625);
	});

	it('splits a container into columns and gutters', () => {
		expect(countLayoutGrid({ width: 1280, columns: 12, gutter: 24, margin: 32 })).toEqual({
			content: 1216,
			column: 79.33333333333333,
			span: 79.33333333333333 * 6 + 24 * 5
		});
	});
});
