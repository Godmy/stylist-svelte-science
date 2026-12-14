import StoryComponent from '$stylist/marketing/component/organism/traffic-analytics/index.svelte';
import type { RecipeTrafficAnalytics } from '$stylist/marketing/interface/recipe/traffic-analytics';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: '',
	description: '',
	args: {
		totalVisitors: 12500,
		uniqueVisitors: 9800,
		pageViews: 52000,
		timeOnPage: '2m 45s',
		bounceRate: 32,
		trafficSources: [
			{ id: 'direct', name: 'Direct', value: 45, percentage: 45, color: '#3b82f6' },
			{ id: 'social', name: 'Social', value: 25, percentage: 25, color: '#8b5cf6' },
			{ id: 'referral', name: 'Referral', value: 20, percentage: 20, color: '#ec4899' },
			{ id: 'organic', name: 'Organic', value: 10, percentage: 10, color: '#10b981' }
		],
		trafficData: [
			{ date: new Date('2022-12-31T21:00:00.000Z'), value: 1000 },
			{ date: new Date('2023-01-01T21:00:00.000Z'), value: 1200 },
			{ date: new Date('2023-01-02T21:00:00.000Z'), value: 900 },
			{ date: new Date('2023-01-03T21:00:00.000Z'), value: 1400 },
			{ date: new Date('2023-01-04T21:00:00.000Z'), value: 1600 },
			{ date: new Date('2023-01-05T21:00:00.000Z'), value: 1800 },
			{ date: new Date('2023-01-06T21:00:00.000Z'), value: 1300 }
		]
	},
	presets: {
		'Variant 2': {
			title: 'Weekly Overview',
			subtitle: 'High traffic period',
			totalVisitors: 3200,
			uniqueVisitors: 2100,
			pageViews: 8900,
			timeOnPage: '1m 12s',
			bounceRate: 72,
			trafficSources: [
				{ id: 'direct', name: 'Direct', value: 45, percentage: 45, color: '#3b82f6' },
				{ id: 'social', name: 'Social', value: 25, percentage: 25, color: '#8b5cf6' },
				{ id: 'referral', name: 'Referral', value: 20, percentage: 20, color: '#ec4899' },
				{ id: 'organic', name: 'Organic', value: 10, percentage: 10, color: '#10b981' }
			],
			trafficData: [
				{ date: new Date('2022-12-31T21:00:00.000Z'), value: 1000 },
				{ date: new Date('2023-01-01T21:00:00.000Z'), value: 1200 },
				{ date: new Date('2023-01-02T21:00:00.000Z'), value: 900 },
				{ date: new Date('2023-01-03T21:00:00.000Z'), value: 1400 },
				{ date: new Date('2023-01-04T21:00:00.000Z'), value: 1600 },
				{ date: new Date('2023-01-05T21:00:00.000Z'), value: 1800 },
				{ date: new Date('2023-01-06T21:00:00.000Z'), value: 1300 }
			]
		}
	}
} satisfies ContractStory<RecipeTrafficAnalytics>;
