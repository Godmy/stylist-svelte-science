import StoryComponent from '$stylist/marketing/component/organism/user-behavior-metrics/index.svelte';
import type { RecipeUserBehaviorMetrics } from '$stylist/marketing/interface/recipe/user-behavior-metrics';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: '',
	description: '',
	args: {
		metrics: [
			{
				id: 'pageviews',
				name: 'Page Views',
				value: '23,456',
				change: 12.5,
				changeType: 'positive',
				description: 'Total number of pages viewed'
			},
			{
				id: 'session',
				name: 'Session Duration',
				value: '4m 32s',
				change: 8.2,
				changeType: 'positive',
				description: 'Average session length'
			},
			{
				id: 'bounce',
				name: 'Bounce Rate',
				value: '32.1%',
				change: -4.3,
				changeType: 'negative',
				description: 'Percentage of single-page sessions'
			},
			{
				id: 'pages',
				name: 'Pages/Session',
				value: '3.24',
				change: 2.1,
				changeType: 'positive',
				description: 'Average pages viewed per session'
			}
		]
	},
	presets: {
		'Variant 2': {
			title: 'Quick Stats',
			subtitle: 'Last 24 hours',
			metrics: [
				{ id: 'clicks', name: 'Clicks', value: '5,120', description: 'Total link clicks' },
				{ id: 'conversions', name: 'Conversions', value: '312', description: 'Goal completions' }
			]
		}
	}
} satisfies ContractStory<RecipeUserBehaviorMetrics>;
