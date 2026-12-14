import BrandPlatform from '$stylist/brand-management/component/organism/brand-platform/index.svelte';
import type { RecipeBrandPlatform } from '$stylist/brand-management/interface/recipe/brand-platform';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Brand platform on StructuredTextEditor. */
export default {
	component: BrandPlatform,
	title: 'BrandPlatform',
	description:
		'Brand platform on StructuredTextEditor. The core statements every brand decision follows.',
	args: {
		values: {
			mission: 'Mission: example text'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				mission: ''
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
} satisfies ContractStory<RecipeBrandPlatform>;
