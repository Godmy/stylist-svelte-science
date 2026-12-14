import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of InfoStyleChecker: Info-style checker. */
export const COPYWRITING_INFO_STYLE_CHECKER_MESSAGE = {
	id: 'copywriting/component/organism/info-style-checker',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		text: 'title',
		textHint: 'hint'
	},
	text: {
		en: {
			title: 'Info-style checker',
			description: 'Finds empty words that weaken a text.',
			empty: 'Nothing yet',
			text: 'Text',
			textHint: 'Paste the text to check'
		},
		ru: {
			title: 'Проверка инфостиля',
			description: 'Находит пустые слова, которые ослабляют текст.',
			empty: 'Пока пусто',
			text: 'Текст',
			textHint: 'Вставьте текст для проверки'
		}
	}
} as const satisfies MessageCatalog;
