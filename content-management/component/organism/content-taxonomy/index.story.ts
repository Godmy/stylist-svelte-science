import ContentTaxonomy from '$stylist/content-management/component/organism/content-taxonomy/index.svelte';
import type { RecipeContentTaxonomy } from '$stylist/content-management/interface/recipe/content-taxonomy';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Content taxonomy on CardsLayout. */
export default {
	component: ContentTaxonomy,
	title: 'ContentTaxonomy',
	description: 'Content taxonomy on CardsLayout. Categories with their scope and tags.',
	args: {
		categories: [
			{
				id: 'guides',
				title: 'Guides',
				description: 'Step-by-step how-tos',
				tags: ['setup', 'billing']
			},
			{
				id: 'news',
				title: 'News',
				description: 'Product updates',
				tags: ['release']
			}
		]
	},
	controls: {
		categories: {
			type: 'json',
			label: 'Categories',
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
			categories: []
		}
	}
} satisfies ContractStory<RecipeContentTaxonomy>;
