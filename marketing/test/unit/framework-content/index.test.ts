import { describe, expect, it } from 'vitest';
import { createFrameworkScores } from '$stylist/marketing/function/create/framework-scores';
import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
import { createFrameworkCards } from '$stylist/marketing/function/create/framework-cards';
import { createFrameworkLabels } from '$stylist/marketing/function/create/framework-labels';
import { createSelectionTones } from '$stylist/marketing/function/create/selection-tones';
import { mergeFrameworkBlockValues } from '$stylist/marketing/function/merge/framework-block-values';

const t = (key: string) => `#${key}`;

describe('framework content helpers', () => {
	it('rates zones in order with zero for unrated ones', () => {
		expect(createFrameworkScores(['a', 'b'] as const, { b: 4 }, t)).toEqual([
			{ id: 'a', label: '#a', hint: '#aHint', value: 0 },
			{ id: 'b', label: '#b', hint: '#bHint', value: 4 }
		]);
	});

	it('builds text blocks with their checks', () => {
		const [first, second] = createFrameworkTextBlocks(['offer', 'call'] as const, t, {
			call: { required: true, maxLength: 60 }
		});
		expect(first).toEqual({ id: 'offer', title: '#offer', hint: '#offerHint' });
		expect(second).toMatchObject({ id: 'call', required: true, maxLength: 60 });
	});

	it('turns items into cards with lists and empty values', () => {
		const [card] = createFrameworkCards(
			[{ id: 'r', title: 'Cases', formats: ['Video', 'Post'] }],
			['goal', 'formats'] as const,
			t
		);
		expect(card).toEqual({
			id: 'r',
			title: 'Cases',
			fields: [
				{ label: '#goalField', value: '' },
				{ label: '#formatsField', value: ['Video', 'Post'] }
			]
		});
	});

	it('labels zones, highlights selections and merges values', () => {
		expect(createFrameworkLabels(['a', 'b'] as const, t)).toEqual(['#a', '#b']);
		expect(createSelectionTones(['hero'])).toEqual({ hero: 'accent' });
		expect(createSelectionTones(undefined)).toEqual({});
		const blocks = [
			{ id: 'a', title: 'A' },
			{ id: 'b', title: 'B' }
		];
		expect(mergeFrameworkBlockValues(blocks, { b: '40%' })).toEqual([
			{ id: 'a', title: 'A' },
			{ id: 'b', title: 'B', value: '40%' }
		]);
	});
});
