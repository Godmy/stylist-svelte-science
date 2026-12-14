import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_COPYWRITING_INFO_STYLE_CHECKER_ZONE } from '$stylist/copywriting/const/array/info-style-checker-zone';

/** Checks of the Info-style checker blocks: required blocks, length limits and stop words. */
export const COPYWRITING_INFO_STYLE_CHECKER_RULE = {
	text: {
		required: true,
		stopWords: [
			'very',
			'really',
			'unique',
			'best',
			'innovative',
			'world-class',
			'cutting-edge',
			'seamless',
			'synergy',
			'очень',
			'уникальн',
			'лучший',
			'инновационн',
			'высококачественн',
			'индивидуальный подход',
			'широкий спектр',
			'является',
			'осуществля',
			'данный'
		]
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_COPYWRITING_INFO_STYLE_CHECKER_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
