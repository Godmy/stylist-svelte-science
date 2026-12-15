import KanoModel from '$stylist/audience/component/organism/kano-model/index.svelte';
import type { RecipeKanoModel } from '$stylist/audience/interface/recipe/kano-model';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Kano model on MatrixLayout. */
export default {
	component: KanoModel,
	title: 'KanoModel',
	description:
		'Kano model on MatrixLayout. Features sorted by how their presence and absence change satisfaction.',
	args: {
		entries: {
			mustBe: ['Secure sign-in', 'Data export'],
			performance: ['Report speed', 'Number of integrations'],
			attractive: ['Weekly AI summary'],
			indifferent: ['Theme colours'],
			reverse: ['Gamification badges']
		},
		values: {
			mustBe: '2',
			performance: '2',
			attractive: '1',
			indifferent: '1',
			reverse: '1'
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				mustBe: ['']
			}
		},
		values: {
			type: 'json',
			label: 'Values',
			description: 'Metric by zone.',
			example: {
				mustBe: ''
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
		},
		'Without metrics': {
			values: {}
		}
	}
} satisfies ContractStory<RecipeKanoModel>;
