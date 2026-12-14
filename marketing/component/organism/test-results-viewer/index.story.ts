import StoryComponent from '$stylist/marketing/component/organism/test-results-viewer/index.svelte';
import type { RecipeTestResultsViewer } from '$stylist/marketing/interface/recipe/test-results-viewer';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: '',
	description: '',
	args: {
		testResults: [
			{
				id: 'a',
				testName: 'Signup',
				variantName: 'Control',
				visitors: 1000,
				conversions: 80,
				conversionRate: 8,
				statisticalSignificance: 96,
				improvement: 0,
				status: 'inconclusive'
			},
			{
				id: 'b',
				testName: 'Signup',
				variantName: 'New form',
				visitors: 1000,
				conversions: 110,
				conversionRate: 11,
				statisticalSignificance: 96,
				improvement: 37.5,
				status: 'winning'
			}
		],
		testOverview: {
			testName: 'Signup',
			startDate: new Date('2026-01-01'),
			status: 'completed',
			winningVariant: 'New form',
			confidence: 96
		},
		showCharts: true,
		showStatisticalSignificance: true
	},
	controls: { showCharts: { type: 'boolean' } },
	presets: {
		Running: {
			testOverview: {
				testName: 'Signup',
				startDate: new Date('2026-01-01'),
				status: 'running',
				confidence: 82
			}
		}
	}
} satisfies ContractStory<RecipeTestResultsViewer>;
