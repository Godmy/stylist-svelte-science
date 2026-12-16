import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';
import type { PublishingContentPlan } from '$stylist/publishing/type/object/content-plan';
import type { PublishingPublication } from '$stylist/publishing/type/object/publication';
import type { PublishingPlacement } from '$stylist/publishing/type/object/placement';
import type { PublishingIdea } from '$stylist/publishing/type/object/idea';

/**
 * A small publishing system to start from and to show the components: a spring media plan with
 * three channels, a content plan with one incomplete item, a published material with two channel
 * versions and a scheduled newsletter, and a topic queue.
 */
export const PUBLISHING_SAMPLE: {
	mediaPlan: PublishingMediaPlan;
	contentPlan: PublishingContentPlan;
	publications: PublishingPublication[];
	placements: PublishingPlacement[];
	ideas: PublishingIdea[];
} = {
	mediaPlan: {
		id: 'spring-2027',
		title: 'Spring 2027',
		start: '2027-03-01',
		end: '2027-05-31',
		goals: [
			{ id: 'reach', title: 'Grow the audience', metric: 'subscribers', target: 1500 },
			{ id: 'leads', title: 'Bring cooking class sign-ups', metric: 'sign-ups', target: 120 }
		],
		audiences: [
			{ id: 'cooks', title: 'Busy home cooks', note: 'Want quick weekday dinners' },
			{ id: 'travellers', title: 'Weekend travellers', note: 'Plan short trips by train' }
		],
		channels: [
			{
				id: 'blog',
				title: 'Site blog',
				kind: 'blog',
				frequency: { count: 1, per: 'week' },
				metrics: ['views', 'read time'],
				audiences: ['cooks', 'travellers']
			},
			{
				id: 'telegram',
				title: 'Telegram channel',
				kind: 'telegram',
				frequency: { count: 3, per: 'week' },
				metrics: ['views', 'reactions'],
				audiences: ['cooks']
			},
			{
				id: 'newsletter',
				title: 'Monthly newsletter',
				kind: 'email',
				frequency: { count: 1, per: 'month' },
				metrics: ['opens', 'clicks'],
				audiences: ['cooks']
			}
		]
	},
	contentPlan: {
		id: 'spring-2027-content',
		mediaPlan: 'spring-2027',
		topics: [
			{ id: 'food', title: 'Food' },
			{ id: 'travel', title: 'Travel' }
		],
		rubrics: [
			{ id: 'quick-dinners', title: 'Quick dinners', topic: 'food', formats: ['guide', 'video'] },
			{ id: 'weekend-trips', title: 'Weekend trips', topic: 'travel', formats: ['photoReport'] }
		],
		items: [
			{
				id: 'dinners',
				title: 'Five dinners in 20 minutes',
				goal: 'reach',
				audience: 'cooks',
				topic: 'food',
				rubric: 'quick-dinners',
				format: 'guide',
				type: 'evergreen',
				channels: ['blog', 'telegram', 'newsletter'],
				due: '2027-03-04',
				owner: 'Maria',
				status: 'published'
			},
			{
				id: 'air-fryers',
				title: 'Compact air fryers compared',
				goal: 'leads',
				audience: 'cooks',
				topic: 'food',
				format: 'review',
				type: 'evergreen',
				channels: ['blog', 'newsletter'],
				due: '2027-03-11',
				owner: 'Ivan',
				status: 'draft'
			},
			{
				id: 'festival',
				title: 'Spring food festival opens',
				goal: 'reach',
				audience: 'cooks',
				topic: 'food',
				format: 'article',
				type: 'news',
				channels: ['telegram'],
				due: '2027-03-15',
				owner: 'Maria',
				status: 'planned'
			},
			{
				id: 'tbilisi',
				title: 'A weekend in Tbilisi',
				audience: 'travellers',
				topic: 'travel',
				rubric: 'weekend-trips',
				format: 'photoReport',
				type: 'seasonal',
				channels: ['blog'],
				due: '2027-03-20',
				status: 'planned'
			}
		]
	},
	publications: [
		{
			id: 'dinners',
			item: 'dinners',
			title: 'Five dinners in 20 minutes',
			summary: 'Weekday dinners from what is already in the fridge.',
			body: 'You do not need a free evening to cook a real dinner.\n\nHere are five recipes that take twenty minutes from the fridge to the table.',
			media: [
				{
					kind: 'photo',
					url: 'https://example.com/dinners/cover.jpg',
					caption: 'Shakshuka in ten minutes',
					credit: 'Maria K.'
				},
				{
					kind: 'video',
					url: 'https://example.com/dinners/video.mp4',
					caption: 'All five dinners in one minute'
				}
			],
			sources: [{ title: 'Seasonal produce calendar', url: 'https://example.com/seasonal' }],
			status: 'published'
		}
	],
	placements: [
		{
			id: 'dinners-blog',
			publication: 'dinners',
			channel: 'blog',
			scheduled: '2027-03-04',
			published: '2027-03-04',
			url: 'https://example.com/blog/five-dinners',
			status: 'published',
			metrics: { views: 1840 }
		},
		{
			id: 'dinners-telegram',
			publication: 'dinners',
			channel: 'telegram',
			title: '20-minute dinners: five ideas',
			text: 'Five dinners for busy evenings — the full recipes are in the blog.',
			scheduled: '2027-03-05',
			published: '2027-03-05',
			status: 'published',
			metrics: { views: 3200, reactions: 140 }
		},
		{
			id: 'dinners-newsletter',
			publication: 'dinners',
			channel: 'newsletter',
			title: 'March: dinners in 20 minutes',
			scheduled: '2027-03-31',
			status: 'scheduled'
		}
	],
	ideas: [
		{
			id: 'vegetables',
			title: 'A guide to spring vegetables',
			topic: 'food',
			priority: 'high',
			added: '2027-02-20'
		},
		{
			id: 'night-trains',
			title: 'Night trains for a weekend',
			topic: 'travel',
			added: '2027-02-10'
		},
		{
			id: 'gadgets',
			title: 'Kitchen gadgets not worth buying',
			topic: 'food',
			priority: 'low',
			added: '2027-02-25'
		},
		{
			id: 'dinners',
			title: 'Five dinners in 20 minutes',
			topic: 'food',
			priority: 'high',
			added: '2027-01-15',
			item: 'dinners'
		}
	]
};
