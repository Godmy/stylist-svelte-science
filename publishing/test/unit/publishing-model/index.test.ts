import { describe, expect, it } from 'vitest';
import { PUBLISHING_SAMPLE } from '$stylist/publishing/const/record/publishing-sample';
import { checkPublishingPlanItem } from '$stylist/publishing/function/check/publishing-plan-item';
import { countPublishingCadence } from '$stylist/publishing/function/count/publishing-cadence';
import { createPublishingQueue } from '$stylist/publishing/function/create/publishing-queue';
import { createPublishingKey } from '$stylist/publishing/function/create/publishing-key';
import { createPublishingPlanRows } from '$stylist/publishing/function/create/publishing-plan-rows';
import { createPublishingChainBlocks } from '$stylist/publishing/function/create/publishing-chain-blocks';
import { createPublishingMediaPlanCards } from '$stylist/publishing/function/create/publishing-media-plan-cards';
import { createPublishingCadenceScores } from '$stylist/publishing/function/create/publishing-cadence-scores';
import { resolvePublishingTitle } from '$stylist/publishing/function/resolve/publishing-title';

const { mediaPlan, contentPlan, publications, placements, ideas } = PUBLISHING_SAMPLE;
const t = (key: string, values?: Record<string, string | number>) =>
	values ? `${key}(${Object.values(values).join(',')})` : `#${key}`;
const item = (id: string) => contentPlan.items.find((entry) => entry.id === id)!;

describe('publishing model', () => {
	it('flags the five answers a plan item lacks', () => {
		expect(checkPublishingPlanItem(item('dinners'), mediaPlan)).toEqual([]);
		expect(checkPublishingPlanItem(item('tbilisi'), mediaPlan)).toEqual(['why', 'measure']);
		expect(
			checkPublishingPlanItem(
				{ id: 'x', title: 'X', status: 'idea', channels: ['radio'] },
				mediaPlan
			)
		).toEqual(['why', 'whom', 'topic', 'where', 'measure']);
		expect(checkPublishingPlanItem(item('dinners'), undefined)).toEqual([
			'why',
			'whom',
			'where',
			'measure'
		]);
	});

	it('counts the releases every channel needs over the period and those planned', () => {
		expect(countPublishingCadence(mediaPlan, placements)).toEqual([
			{ channel: 'blog', required: 13, planned: 1, published: 1 },
			{ channel: 'telegram', required: 39, planned: 1, published: 1 },
			{ channel: 'newsletter', required: 3, planned: 1, published: 0 }
		]);
		const outside = [
			{ ...placements[0]!, published: '2027-06-01' },
			{ ...placements[1]!, status: 'cancelled' as const },
			{ ...placements[2]!, scheduled: undefined }
		];
		expect(countPublishingCadence(mediaPlan, outside).map((cadence) => cadence.planned)).toEqual([
			0, 0, 0
		]);
	});

	it('queues ideas not yet planned by priority, then by age', () => {
		expect(createPublishingQueue(ideas).map((idea) => idea.id)).toEqual([
			'vegetables',
			'night-trains',
			'gadgets'
		]);
	});

	it('builds vocabulary keys and resolves titles with fallbacks', () => {
		expect(createPublishingKey('format', 'photoReport')).toBe('formatPhotoReport');
		expect(resolvePublishingTitle('blog', mediaPlan.channels)).toBe('Site blog');
		expect(resolvePublishingTitle('food', [], (id) => `typical ${id}`)).toBe('typical food');
		expect(resolvePublishingTitle('unknown', [])).toBe('unknown');
		expect(resolvePublishingTitle(undefined, [])).toBe('');
	});

	it('resolves content plan rows in date order with labels and problems', () => {
		const rows = createPublishingPlanRows(contentPlan, mediaPlan, t);
		expect(rows.map((row) => row.id)).toEqual(['dinners', 'air-fryers', 'festival', 'tbilisi']);
		expect(rows[0]).toMatchObject({
			why: 'Grow the audience',
			whom: 'Busy home cooks',
			topic: 'Food',
			rubric: 'Quick dinners',
			format: '#formatGuide',
			type: '#typeEvergreen',
			where: ['Site blog', 'Telegram channel', 'Monthly newsletter'],
			measure: 'subscribers',
			problems: []
		});
		expect(rows[3]!.problems).toEqual(['why', 'measure']);
		const typical = createPublishingPlanRows({ ...contentPlan, topics: [] }, mediaPlan, t);
		expect(typical[0]!.topic).toBe('#topicFood');
	});

	it('summarises every stage of the chain and marks incomplete planning', () => {
		const blocks = createPublishingChainBlocks(
			{ mediaPlan, contentPlan, publications, placements },
			t
		);
		expect(blocks.map((block) => block.id)).toEqual([
			'mediaPlan',
			'contentPlan',
			'publication',
			'placement'
		]);
		expect(blocks[0]!.items).toEqual(['goals(2)', 'audiences(2)', 'channels(3)']);
		expect(blocks[1]).toMatchObject({
			items: ['topics(2)', 'items(4)', 'incomplete(1)'],
			tone: 'negative'
		});
		expect(blocks[3]!.items).toEqual(['placements(3)', 'channels(3)']);
		expect(createPublishingChainBlocks({}, t).every((block) => !block.items?.length)).toBe(true);
	});

	it('turns the media plan into cards and the cadence into scores', () => {
		const cards = createPublishingMediaPlanCards(mediaPlan, t);
		expect(cards.goals[0]!.fields).toEqual([
			{ label: '#metricField', value: 'subscribers' },
			{ label: '#targetField', value: '1500' }
		]);
		expect(cards.channels[1]!.fields[1]).toEqual({
			label: '#frequencyField',
			value: 'frequency(3,#periodWeek)'
		});
		const scores = createPublishingCadenceScores(mediaPlan, placements, t);
		expect(scores[0]).toMatchObject({ id: 'blog', label: 'Site blog', value: 1, max: 13 });
		const free = { ...mediaPlan, channels: [{ id: 'blog', title: 'Blog', kind: 'blog' as const }] };
		expect(createPublishingCadenceScores(free, placements, t)[0]).toMatchObject({
			max: 1,
			hint: '#noFrequency'
		});
	});
});
