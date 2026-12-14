import HeroHubHelp from '$stylist/content-management/component/organism/hero-hub-help/index.svelte';
import type { RecipeHeroHubHelp } from '$stylist/content-management/interface/recipe/hero-hub-help';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Hero · Hub · Help on PyramidLayout. */
export default {
	component: HeroHubHelp,
	title: 'HeroHubHelp',
	description:
		'Hero · Hub · Help on PyramidLayout. Rare big moments on top, regular content in the middle, evergreen help at the base.',
	args: {
		entries: {
			hero: ['Hero: example'],
			hub: ['Hub: example']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				hero: ['']
			}
		},
		title: {
			type: 'text',
			label: 'Title',
			description: 'Overrides the framework name.'
		},
		description: {
			type: 'text',
			label: 'Description',
			description: 'Overrides the framework note.'
		},
		class: {
			type: 'text',
			label: 'Class',
			description: 'Extra classes on the section.'
		}
	},
	presets: {
		Empty: {
			entries: {}
		}
	}
} satisfies ContractStory<RecipeHeroHubHelp>;
