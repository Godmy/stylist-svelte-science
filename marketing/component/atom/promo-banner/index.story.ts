import { TOKEN_COLOR_TONE } from '$stylist/design-token/const/array/color-tone';
import StoryComponent from '$stylist/marketing/component/atom/promo-banner/index.svelte';
import type { RecipePromoBanner } from '$stylist/marketing/interface/recipe/promo-banner';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'Promo Banner',
	description: 'A promotional banner component.',
	args: {
		title: 'Limited Time Offer',
		description: 'Get 30% off on all premium plans. Offer ends soon!',
		cta: 'Claim Offer',
		variant: 'success',
		image: 'https://placehold.co/150x80/3B82F6/FFFFFF?text=Promo'
	},
	controls: {
		title: { type: 'text' },
		description: { type: 'text' },
		cta: { type: 'text' },
		variant: {
			type: 'select',
			options: TOKEN_COLOR_TONE.filter((value) =>
				['primary', 'secondary', 'success', 'warning', 'danger'].includes(value)
			)
		},
		image: { type: 'text' }
	}
} satisfies ContractStory<
	RecipePromoBanner & {
		title?: string;
		description?: string;
		cta?: string;
		variant?: string | number;
		image?: string;
	}
>;
