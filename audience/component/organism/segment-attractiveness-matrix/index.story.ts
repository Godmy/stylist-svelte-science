import SegmentAttractivenessMatrix from '$stylist/audience/component/organism/segment-attractiveness-matrix/index.svelte';
import type { RecipeSegmentAttractivenessMatrix } from '$stylist/audience/interface/recipe/segment-attractiveness-matrix';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Segment attractiveness matrix on MatrixLayout. */
export default {
	component: SegmentAttractivenessMatrix,
	title: 'SegmentAttractivenessMatrix',
	description:
		'Segment attractiveness matrix on MatrixLayout. Segments placed by their attractiveness and by our ability to win them (GE–McKinsey grid).',
	args: {
		entries: {
			highStrong: ['Small design studios'],
			highAverage: ['E-commerce teams'],
			highWeak: ['Enterprise'],
			mediumStrong: ['Freelancers'],
			lowAverage: ['Students'],
			lowWeak: ['Print agencies']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				highStrong: ['']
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
} satisfies ContractStory<RecipeSegmentAttractivenessMatrix>;
