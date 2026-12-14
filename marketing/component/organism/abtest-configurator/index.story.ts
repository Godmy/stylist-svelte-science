import StoryComponent from '$stylist/marketing/component/organism/abtest-configurator/index.svelte';
import type { RecipeAbtestConfigurator } from '$stylist/marketing/interface/recipe/abtest-configurator';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: '',
	description: '',
	args: {
		initialTest: {
			id: 'ab-test-1',
			name: 'Homepage CTA Button',
			description: 'Testing different CTA button designs',
			variants: [
				{
					id: 'variant-a',
					name: 'Original',
					description: 'Blue button',
					weight: 50,
					isActive: true
				},
				{ id: 'variant-b', name: 'Test', description: 'Green button', weight: 50, isActive: true }
			],
			startDate: new Date('2026-10-21T04:44:35.599Z'),
			endDate: new Date('2026-11-20T04:44:35.599Z'),
			status: 'draft',
			successMetrics: ['Conversion Rate', 'Click Through Rate']
		}
	},
	presets: {
		'Variant 2': {
			initialTest: {
				id: 'ab-test-1',
				name: 'Homepage CTA Button',
				description: 'Testing different CTA button designs',
				variants: [
					{
						id: 'variant-a',
						name: 'Original',
						description: 'Blue button',
						weight: 50,
						isActive: true
					},
					{ id: 'variant-b', name: 'Test', description: 'Green button', weight: 50, isActive: true }
				],
				startDate: new Date('2026-10-21T04:44:35.602Z'),
				endDate: new Date('2026-11-20T04:44:35.602Z'),
				status: 'running',
				successMetrics: ['Conversion Rate', 'Click Through Rate']
			}
		},
		'Variant 3': {
			initialTest: {
				id: 'ab-test-1',
				name: 'Homepage CTA Button',
				description: 'Testing different CTA button designs',
				variants: [
					{
						id: 'variant-a',
						name: 'Original',
						description: 'Blue button',
						weight: 50,
						isActive: true
					},
					{ id: 'variant-b', name: 'Test', description: 'Green button', weight: 50, isActive: true }
				],
				startDate: new Date('2026-10-21T04:44:35.605Z'),
				endDate: new Date('2026-11-20T04:44:35.605Z'),
				status: 'completed',
				successMetrics: ['Conversion Rate', 'Click Through Rate']
			}
		}
	}
} satisfies ContractStory<RecipeAbtestConfigurator>;
