import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Headline4u: 4U headline test. */
export const COPYWRITING_HEADLINE_4U_MESSAGE = {
	id: 'copywriting/component/organism/headline-4u',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		useful: 'title',
		usefulHint: 'hint',
		unique: 'title',
		uniqueHint: 'hint',
		ultraSpecific: 'title',
		ultraSpecificHint: 'hint',
		urgent: 'title',
		urgentHint: 'hint',
		average: 'label'
	},
	text: {
		en: {
			title: '4U headline test',
			description: 'Rate the headline from 1 to 4 on each U.',
			empty: 'Nothing yet',
			useful: 'Useful',
			usefulHint: 'Does it promise a benefit?',
			unique: 'Unique',
			uniqueHint: 'Is it different from the rest?',
			ultraSpecific: 'Ultra-specific',
			ultraSpecificHint: 'Numbers, names, facts',
			urgent: 'Urgent',
			urgentHint: 'Why read it now?',
			average: 'Average score'
		},
		ru: {
			title: 'Проверка заголовка 4U',
			description: 'Оцените заголовок от 1 до 4 по каждому U.',
			empty: 'Пока пусто',
			useful: 'Полезность',
			usefulHint: 'Обещает ли выгоду?',
			unique: 'Уникальность',
			uniqueHint: 'Отличается ли от остальных?',
			ultraSpecific: 'Конкретность',
			ultraSpecificHint: 'Цифры, имена, факты',
			urgent: 'Срочность',
			urgentHint: 'Почему читать сейчас?',
			average: 'Средняя оценка'
		}
	}
} as const satisfies MessageCatalog;
