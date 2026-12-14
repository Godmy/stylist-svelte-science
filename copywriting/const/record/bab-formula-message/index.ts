import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of BabFormula: BAB formula. */
export const COPYWRITING_BAB_FORMULA_MESSAGE = {
	id: 'copywriting/component/organism/bab-formula',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		before: 'title',
		beforeHint: 'hint',
		after: 'title',
		afterHint: 'hint',
		bridge: 'title',
		bridgeHint: 'hint'
	},
	text: {
		en: {
			title: 'BAB formula',
			description: 'Before, after, bridge.',
			empty: 'Nothing yet',
			before: 'Before',
			beforeHint: 'Life with the problem',
			after: 'After',
			afterHint: 'Life without it',
			bridge: 'Bridge',
			bridgeHint: 'How the product gets them there'
		},
		ru: {
			title: 'Формула BAB',
			description: 'До, после, мост.',
			empty: 'Пока пусто',
			before: 'До',
			beforeHint: 'Жизнь с проблемой',
			after: 'После',
			afterHint: 'Жизнь без неё',
			bridge: 'Мост',
			bridgeHint: 'Как продукт ведёт туда'
		}
	}
} as const satisfies MessageCatalog;
