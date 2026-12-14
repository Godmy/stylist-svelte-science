import StoryComponent from '$stylist/marketing/component/molecule/conversion-funnel/index.svelte';
import type { RecipeConversionFunnel } from '$stylist/marketing/interface/recipe/conversion-funnel';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'Molecules / Information / Marketing / ConversionFunnel',
	description: 'Conversion stages with dropoff and progression visibility.',
	args: {
		title: 'Checkout funnel',
		subtitle: 'Website sales',
		steps: [
			{ id: 'visitors', name: 'Visitors', value: 10000, color: '#2563EB' },
			{ id: 'product', name: 'Product view', value: 4700, color: '#3B82F6' },
			{ id: 'checkout', name: 'Checkout start', value: 1300, color: '#60A5FA' },
			{ id: 'purchase', name: 'Purchase', value: 540, color: '#93C5FD' }
		],
		showConversionRate: true,
		showPercentage: true,
		showValues: true,
		showTrend: true
	}
} satisfies ContractStory<RecipeConversionFunnel>;
