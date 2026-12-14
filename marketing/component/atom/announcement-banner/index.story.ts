import StoryComponent from '$stylist/marketing/component/atom/announcement-banner/index.svelte';
import type { RecipeAnnouncementBanner } from '$stylist/marketing/interface/recipe/announcement-banner';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'Announcement Banner',
	description: 'An announcement banner component for displaying important notifications.',
	args: {
		title: 'New feature',
		description: 'Try our new announcement banner component.',
		icon: 'https://placehold.co/64x64/0ea5e9/ffffff?text=NEW'
	},
	controls: { title: { type: 'text' }, description: { type: 'text' }, icon: { type: 'text' } }
} satisfies ContractStory<
	RecipeAnnouncementBanner & { title?: string; description?: string; icon?: string }
>;
