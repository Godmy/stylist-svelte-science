import MediaBrief from '$stylist/media-planning/component/organism/media-brief/index.svelte';
import type { RecipeMediaBrief } from '$stylist/media-planning/interface/recipe/media-brief';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Media brief on StructuredTextEditor. */
export default {
	component: MediaBrief,
	title: 'MediaBrief',
	description:
		'Media brief on StructuredTextEditor. What the media plan must achieve and within which limits.',
	args: {
		values: {
			objective: 'Objective: example text'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				objective: ''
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
			values: {}
		}
	}
} satisfies ContractStory<RecipeMediaBrief>;
