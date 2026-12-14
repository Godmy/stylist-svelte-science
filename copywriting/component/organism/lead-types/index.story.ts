import LeadTypes from '$stylist/copywriting/component/organism/lead-types/index.svelte';
import type { RecipeLeadTypes } from '$stylist/copywriting/interface/recipe/lead-types';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Lead types on MatrixLayout. */
export default {
	component: LeadTypes,
	title: 'LeadTypes',
	description:
		'Lead types on MatrixLayout. Six ways to open a sales text, from direct to indirect.',
	args: {
		entries: {
			offer: ['Offer: example'],
			promise: ['Promise: example'],
			problemSolution: ['Problem–solution: example']
		},
		selected: ['offer']
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				offer: ['']
			}
		},
		selected: {
			type: 'json',
			label: 'Selected',
			description: 'Highlighted zones.',
			example: ['offer']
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
		'Two selected': {
			selected: ['offer', 'story']
		}
	}
} satisfies ContractStory<RecipeLeadTypes>;
