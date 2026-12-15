import Segmentation5w from '$stylist/audience/component/organism/segmentation-5w/index.svelte';
import type { RecipeSegmentation5w } from '$stylist/audience/interface/recipe/segmentation-5w';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** 5W segmentation (Sherrington) on RadialLayout. */
export default {
	component: Segmentation5w,
	title: 'Segmentation5w',
	description:
		'5W segmentation (Sherrington) on RadialLayout. A segment described by five questions: what, who, why, when and where.',
	args: {
		entries: {
			what: ['Online yoga subscription'],
			who: ['Office workers aged 25–40; decide themselves'],
			why: ['Back pain from sitting all day'],
			when: ['January and September, after holidays'],
			where: ['Instagram ads', 'App stores']
		},
		subject: 'Office yoga'
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				what: ['']
			}
		},
		subject: {
			type: 'text',
			label: 'Subject',
			description: 'Title of the centre.'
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
		},
		'Named subject': {
			subject: 'Northwind Tea'
		}
	}
} satisfies ContractStory<RecipeSegmentation5w>;
