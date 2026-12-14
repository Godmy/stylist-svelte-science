import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of CopywritingBrief: Copywriting brief. */
export const COPYWRITING_COPYWRITING_BRIEF_MESSAGE = {
	id: 'copywriting/component/organism/copywriting-brief',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		product: 'title',
		productHint: 'hint',
		audience: 'title',
		audienceHint: 'hint',
		goal: 'title',
		goalHint: 'hint',
		insight: 'title',
		insightHint: 'hint',
		message: 'title',
		messageHint: 'hint',
		tone: 'title',
		toneHint: 'hint',
		mandatory: 'title',
		mandatoryHint: 'hint',
		deadline: 'title',
		deadlineHint: 'hint'
	},
	text: {
		en: {
			title: 'Copywriting brief',
			description: 'Everything a writer needs before the first line.',
			empty: 'Nothing yet',
			product: 'Product',
			productHint: 'What we write about',
			audience: 'Audience',
			audienceHint: 'Who reads it',
			goal: 'Goal',
			goalHint: 'What the reader should do',
			insight: 'Insight',
			insightHint: 'A truth about the reader',
			message: 'Key message',
			messageHint: 'One thing to remember',
			tone: 'Tone',
			toneHint: 'How it should sound',
			mandatory: 'Mandatory',
			mandatoryHint: 'Legal lines, links, terms',
			deadline: 'Deadline',
			deadlineHint: 'When it is due'
		},
		ru: {
			title: 'Бриф копирайтера',
			description: 'Всё, что нужно автору до первой строки.',
			empty: 'Пока пусто',
			product: 'Продукт',
			productHint: 'О чём пишем',
			audience: 'Аудитория',
			audienceHint: 'Кто читает',
			goal: 'Цель',
			goalHint: 'Что читатель должен сделать',
			insight: 'Инсайт',
			insightHint: 'Правда о читателе',
			message: 'Ключевое сообщение',
			messageHint: 'Одна мысль, которая запомнится',
			tone: 'Тон',
			toneHint: 'Как должно звучать',
			mandatory: 'Обязательное',
			mandatoryHint: 'Юридические строки, ссылки, термины',
			deadline: 'Срок',
			deadlineHint: 'Когда сдать'
		}
	}
} as const satisfies MessageCatalog;
