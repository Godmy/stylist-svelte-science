import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of AidaFormula: AIDA formula. */
export const COPYWRITING_AIDA_FORMULA_MESSAGE = {
	id: 'copywriting/component/organism/aida-formula',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		attention: 'title',
		attentionHint: 'hint',
		interest: 'title',
		interestHint: 'hint',
		desire: 'title',
		desireHint: 'hint',
		action: 'title',
		actionHint: 'hint'
	},
	text: {
		en: {
			title: 'AIDA formula',
			description: 'Attention, interest, desire, action.',
			empty: 'Nothing yet',
			attention: 'Attention',
			attentionHint: 'A headline that stops the reader',
			interest: 'Interest',
			interestHint: 'Why it matters to the reader',
			desire: 'Desire',
			desireHint: 'The result they will get',
			action: 'Action',
			actionHint: 'What to do now'
		},
		ru: {
			title: 'Формула AIDA',
			description: 'Внимание, интерес, желание, действие.',
			empty: 'Пока пусто',
			attention: 'Внимание',
			attentionHint: 'Заголовок, который останавливает',
			interest: 'Интерес',
			interestHint: 'Почему это важно читателю',
			desire: 'Желание',
			desireHint: 'Результат, который они получат',
			action: 'Действие',
			actionHint: 'Что сделать сейчас'
		}
	}
} as const satisfies MessageCatalog;
