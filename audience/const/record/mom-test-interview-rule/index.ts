import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_AUDIENCE_MOM_TEST_INTERVIEW_ZONE } from '$stylist/audience/const/array/mom-test-interview-zone';

/** Checks of the Customer interview (The Mom Test) blocks: required blocks, length limits and stop words. */
export const AUDIENCE_MOM_TEST_INTERVIEW_RULE = {
	goal: {
		required: true
	},
	context: {
		required: true,
		stopWords: [
			'would you',
			'will you',
			'do you think',
			'do you like',
			'купили бы',
			'стали бы',
			'как вы думаете',
			'нравится ли'
		]
	},
	problem: {
		stopWords: ['would you', 'will you', 'do you think', 'купили бы', 'стали бы', 'как вы думаете']
	},
	solution: {
		stopWords: ['would you', 'will you', 'купили бы', 'стали бы']
	},
	cost: {
		stopWords: ['would you pay', 'how much would', 'сколько бы', 'заплатили бы']
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_AUDIENCE_MOM_TEST_INTERVIEW_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
