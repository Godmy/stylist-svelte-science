import ContentModel from '$stylist/content-management/component/organism/content-model/index.svelte';
import type { RecipeContentModel } from '$stylist/content-management/interface/recipe/content-model';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Content model on CardsLayout. */
export default {
	component: ContentModel,
	title: 'ContentModel',
	description:
		'Content model on CardsLayout. Content types with their purpose, fields and relations.',
	args: {
		types: [
			{
				id: 'article',
				title: 'Article',
				purpose: 'Long-form reading',
				fields: ['Title', 'Lead', 'Body', 'Cover'],
				relations: ['Author', 'Topic']
			},
			{
				id: 'author',
				title: 'Author',
				purpose: 'Byline and bio',
				fields: ['Name', 'Photo', 'Bio']
			}
		]
	},
	controls: {
		types: {
			type: 'json',
			label: 'Types',
			description: 'Items as cards.',
			example: [
				{
					id: '',
					title: ''
				}
			]
		},
		columns: {
			type: 'number',
			label: 'Columns',
			description: 'Columns at the widest breakpoint.'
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
		'One column': {
			columns: 1
		},
		Empty: {
			types: []
		}
	}
} satisfies ContractStory<RecipeContentModel>;
