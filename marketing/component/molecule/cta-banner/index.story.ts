import StoryComponent from '$stylist/marketing/component/molecule/cta-banner/index.svelte';
import type { RecipeCtaBanner } from '$stylist/marketing/interface/recipe/cta-banner';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'Molecules / Information / Marketing / CtaBanner',
	description: 'Marketing call-to-action banner with multiple background variants.',
	args: {
		title: 'Ready to launch faster?',
		backgroundVariant: 'gradient',
		description: 'Install the library and ship production-ready UI blocks.',
		backgroundImage: 'https://placehold.co/1200x320'
	},
	controls: {
		title: { type: 'text' },
		backgroundVariant: { type: 'select', options: ['gradient', 'solid', 'image'] }
	}
} satisfies ContractStory<
	RecipeCtaBanner & { title?: string; backgroundVariant?: string | number }
>;
