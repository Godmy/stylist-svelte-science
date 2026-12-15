import { describe, expect, it } from 'vitest';
import { countProductMarketFit } from '$stylist/audience/function/count/product-market-fit';
import { createAudienceSegmentProductBlocks } from '$stylist/audience/function/create/segment-product-blocks';
import { createAudienceCustomerJourneyBlocks } from '$stylist/audience/function/create/customer-journey-blocks';
import { TOKEN_AUDIENCE_CUSTOMER_JOURNEY_MAP_ZONE } from '$stylist/audience/const/array/customer-journey-map-zone';

const t = (key: string) => `#${key}`;

describe('audience calculations', () => {
	it('counts the Sean Ellis survey without those who no longer use the product', () => {
		const result = countProductMarketFit({ very: 48, somewhat: 52, not: 30, noLonger: 10 });
		expect(result.responses).toBe(130);
		expect(result.veryShare).toBeCloseTo(36.923, 3);
		expect(result.notShare).toBeCloseTo(23.077, 3);
		expect(result.margin).toBeCloseTo(-3.077, 3);
		expect(countProductMarketFit({ very: 50, somewhat: 30, not: 20 }).margin).toBe(10);
	});

	it('builds segment × product cells row by row with fit titles and tones', () => {
		const blocks = createAudienceSegmentProductBlocks(
			[
				{ id: 'a', title: 'A' },
				{ id: 'b', title: 'B' }
			],
			[
				{ id: 'x', title: 'X' },
				{ id: 'y', title: 'Y' }
			],
			{ a: { x: { fit: 'core', items: ['main'], value: '60%' }, y: { fit: 'growth' } } },
			t
		);
		expect(blocks.map((block) => block.id)).toEqual(['a:x', 'a:y', 'b:x', 'b:y']);
		expect(blocks[0]).toEqual({
			id: 'a:x',
			title: '#core',
			items: ['main'],
			value: '60%',
			tone: 'positive'
		});
		expect(blocks[1]).toMatchObject({ title: '#growth', tone: 'accent' });
		expect(blocks[3]).toMatchObject({ title: '#none', tone: 'neutral', items: [] });
	});

	it('builds journey cells by row across stages with the mood on the emotions row', () => {
		const blocks = createAudienceCustomerJourneyBlocks(
			[
				{ id: 'search', title: 'Search', mood: 1, actions: ['Googles'] },
				{ id: 'trial', title: 'Trial', mood: -2, pains: ['No group'] }
			],
			TOKEN_AUDIENCE_CUSTOMER_JOURNEY_MAP_ZONE,
			t
		);
		expect(blocks).toHaveLength(12);
		expect(blocks[0]).toMatchObject({
			id: 'actions:search',
			title: '#actions',
			items: ['Googles']
		});
		const emotions = blocks.filter((block) => block.id.startsWith('emotions:'));
		expect(emotions.map((block) => [block.value, block.tone])).toEqual([
			['+1', 'positive'],
			['−2', 'negative']
		]);
		expect(blocks.find((block) => block.id === 'pains:trial')).toMatchObject({
			items: ['No group'],
			tone: 'negative'
		});
		expect(blocks.find((block) => block.id === 'opportunities:search')?.tone).toBe('accent');
	});
});
