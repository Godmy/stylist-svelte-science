import StoryComponent from '$stylist/marketing/component/molecule/hero/index.svelte';
import type { RecipeHero } from '$stylist/marketing/interface/recipe/hero';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'Hero',
	description: 'Large header section with title, stats, and CTAs.',
	args: {
		title: 'Ship Features Faster',
		subtitle: 'Design, build, and deploy with a unified workflow.',
		backgroundVariant: 'gradient',
		height: 'full'
	},
	controls: {
		title: { type: 'text' },
		subtitle: { type: 'text' },
		backgroundVariant: { type: 'select', options: ['gradient', 'image', 'particles'] },
		height: { type: 'select', options: ['auto', 'half', 'screen'] }
	}
} satisfies ContractStory<
	RecipeHero & {
		title?: string;
		subtitle?: string;
		backgroundVariant?: string | number;
		height?: string | number;
	}
>;
