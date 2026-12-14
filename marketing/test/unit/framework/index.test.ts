import { describe, expect, it } from 'vitest';
import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
import { resolveBcgQuadrant } from '$stylist/marketing/function/resolve/bcg-quadrant';
import { mergeBcgEntries } from '$stylist/marketing/function/merge/bcg-entries';
import { createBuyerPersonaCards } from '$stylist/marketing/function/create/buyer-persona-cards';
import { createJobStoryCards } from '$stylist/marketing/function/create/job-story-cards';
import { createPorterForceScores } from '$stylist/marketing/function/create/porter-force-scores';
import { TOKEN_MARKETING_PORTER_ZONE } from '$stylist/marketing/const/array/porter-zone';
import { TOKEN_MARKETING_BUSINESS_MODEL_ZONE } from '$stylist/marketing/const/array/business-model-zone';
import { TOKEN_MARKETING_BUSINESS_MODEL_AREA } from '$stylist/marketing/const/array/business-model-area';
import { TOKEN_MARKETING_LEAN_CANVAS_ZONE } from '$stylist/marketing/const/array/lean-canvas-zone';
import { TOKEN_MARKETING_LEAN_CANVAS_AREA } from '$stylist/marketing/const/array/lean-canvas-area';
import { TOKEN_MARKETING_VALUE_PROPOSITION_ZONE } from '$stylist/marketing/const/array/value-proposition-zone';
import { TOKEN_MARKETING_VALUE_PROPOSITION_AREA } from '$stylist/marketing/const/array/value-proposition-area';

const echo = (key: string, values?: Record<string, string | number>) =>
	values ? `${key}:${Object.values(values).join(',')}` : key;

describe('marketing framework functions', () => {
	it('builds blocks per zone with hints, entries and tones', () => {
		expect(
			createMarketingFrameworkBlocks(['a', 'b'] as const, { a: ['x'] }, echo, { b: 'negative' })
		).toEqual([
			{ id: 'a', title: 'a', hint: 'aHint', items: ['x'], tone: undefined },
			{ id: 'b', title: 'b', hint: 'bHint', items: [], tone: 'negative' }
		]);
	});

	it('classifies BCG products on the thresholds', () => {
		expect(resolveBcgQuadrant({ name: 'a', share: 1, growth: 10 })).toBe('star');
		expect(resolveBcgQuadrant({ name: 'b', share: 0.9, growth: 12 })).toBe('question');
		expect(resolveBcgQuadrant({ name: 'c', share: 2, growth: 3 })).toBe('cow');
		expect(resolveBcgQuadrant({ name: 'd', share: 0.2, growth: 1 })).toBe('dog');
		expect(resolveBcgQuadrant({ name: 'e', share: 0.5, growth: 12 }, 0.5, 15)).toBe('cow');
	});

	it('merges written BCG entries with placed products without mutating them', () => {
		const entries = { star: ['Note'] };
		const merged = mergeBcgEntries(entries, [
			{ name: 'Matcha', share: 1.2, growth: 18 },
			{ name: 'Box', share: 0.3, growth: 2 }
		]);
		expect(merged).toEqual({ star: ['Note', 'Matcha · 1.2×, 18%'], dog: ['Box · 0.3×, 2%'] });
		expect(entries.star).toEqual(['Note']);
	});

	it('turns personas and job stories into cards', () => {
		const [persona] = createBuyerPersonaCards([{ id: 'p', name: 'Anna', quote: 'Fast' }], echo);
		expect(persona.fields.map((field) => field.label)).toEqual([
			'demographics',
			'goals',
			'pains',
			'channels',
			'objections',
			'quote'
		]);
		expect(persona.fields[5].value).toBe('“Fast”');
		const [job] = createJobStoryCards(
			[{ id: 'j', situation: 's', motivation: 'm', outcome: 'o', kind: 'emotional' }],
			echo
		);
		expect(job).toMatchObject({ title: 'job:1', subtitle: 'emotional', tone: 'positive' });
	});

	it('keeps only rated Porter forces in zone order', () => {
		expect(
			createPorterForceScores(TOKEN_MARKETING_PORTER_ZONE, { buyers: 5, rivalry: 4 }, echo)
		).toEqual([
			{ id: 'rivalry', label: 'rivalry', value: 4 },
			{ id: 'buyers', label: 'buyers', value: 5 }
		]);
	});

	it.each([
		['business model', TOKEN_MARKETING_BUSINESS_MODEL_ZONE, TOKEN_MARKETING_BUSINESS_MODEL_AREA],
		['lean', TOKEN_MARKETING_LEAN_CANVAS_ZONE, TOKEN_MARKETING_LEAN_CANVAS_AREA],
		[
			'value proposition',
			TOKEN_MARKETING_VALUE_PROPOSITION_ZONE,
			TOKEN_MARKETING_VALUE_PROPOSITION_AREA
		]
	])('%s canvas areas use exactly its zones in rows of equal width', (_, zones, areas) => {
		const cells = areas.map((row) => row.split(' '));
		expect(new Set(cells.flat())).toEqual(new Set(zones));
		expect(new Set(cells.map((row) => row.length)).size).toBe(1);
	});
});
