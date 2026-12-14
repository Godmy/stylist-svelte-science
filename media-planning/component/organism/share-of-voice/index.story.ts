import ShareOfVoice from '$stylist/media-planning/component/organism/share-of-voice/index.svelte';
import type { RecipeShareOfVoice } from '$stylist/media-planning/interface/recipe/share-of-voice';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Share of voice on MetricCalculator. */
export default {
	component: ShareOfVoice,
	title: 'ShareOfVoice',
	description:
		'Share of voice on MetricCalculator. Share of voice against share of market: excess SOV predicts growth.',
	args: {
		values: {}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Initial inputs by id.',
			example: {
				brandSpend: 2000000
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
		Doubled: {
			values: {
				brandSpend: 4000000,
				marketSpend: 20000000
			}
		}
	}
} satisfies ContractStory<RecipeShareOfVoice>;
