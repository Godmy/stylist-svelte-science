import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
import type { RecipeFrameworkGuide } from '$stylist/marketing/interface/recipe/framework-guide';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Notes of a method from the domain's content files: open the disclosure to read them. */
export default {
	component: FrameworkGuide,
	title: 'FrameworkGuide',
	description:
		'Reference and practice notes read from data/md/<family>-content-<locale>/index.md in the current locale, with facts from data/json.',
	args: {
		library: MARKETING_CONTENT,
		family: 'swot-analysis',
		open: true,
		labels: {
			strengths: 'Strengths',
			weaknesses: 'Weaknesses',
			opportunities: 'Opportunities',
			threats: 'Threats'
		}
	},
	controls: {
		family: {
			type: 'select',
			label: 'Family',
			options: Object.keys(MARKETING_CONTENT.meta).sort()
		},
		open: { type: 'boolean', label: 'Open' },
		class: { type: 'text', label: 'Class' }
	},
	presets: {
		Practice: { family: 'abtest-configurator', labels: undefined },
		'Without notes': { family: 'framework-guide', labels: undefined },
		Collapsed: { open: false }
	}
} satisfies ContractStory<RecipeFrameworkGuide>;
