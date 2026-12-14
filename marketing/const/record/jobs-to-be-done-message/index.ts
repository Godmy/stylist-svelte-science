import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of JobsToBeDone: heading, zones with their guiding hints and labels. */
export const MARKETING_JOBS_TO_BE_DONE_MESSAGE = {
	id: 'marketing/component/organism/jobs-to-be-done',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		job: 'label',
		situation: 'label',
		motivation: 'label',
		outcome: 'label',
		functional: 'label',
		emotional: 'label',
		social: 'label'
	},
	text: {
		en: {
			title: 'Jobs to be done',
			description: 'When a situation arises, what customers want to achieve and why.',
			empty: 'Nothing yet',
			job: 'Job {number}',
			situation: 'When…',
			motivation: 'I want to…',
			outcome: 'So I can…',
			functional: 'Functional job',
			emotional: 'Emotional job',
			social: 'Social job'
		},
		ru: {
			title: 'Jobs to be done',
			description: 'В какой ситуации, что клиент хочет сделать и ради чего.',
			empty: 'Пока пусто',
			job: 'Работа {number}',
			situation: 'Когда…',
			motivation: 'Я хочу…',
			outcome: 'Чтобы…',
			functional: 'Функциональная работа',
			emotional: 'Эмоциональная работа',
			social: 'Социальная работа'
		}
	}
} as const satisfies MessageCatalog;
