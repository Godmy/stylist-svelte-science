import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ContentRubricator: Content rubricator. */
export const CONTENT_MANAGEMENT_CONTENT_RUBRICATOR_MESSAGE = {
	id: 'content-management/component/organism/content-rubricator',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		goalField: 'label',
		formatsField: 'label',
		frequencyField: 'label'
	},
	text: {
		en: {
			title: 'Content rubricator',
			description: 'Rubrics with their goal, formats and frequency.',
			empty: 'Nothing yet',
			goalField: 'Goal',
			formatsField: 'Formats',
			frequencyField: 'Frequency'
		},
		ru: {
			title: 'Рубрикатор контента',
			description: 'Рубрики с целью, форматами и частотой.',
			empty: 'Пока пусто',
			goalField: 'Цель',
			formatsField: 'Форматы',
			frequencyField: 'Частота'
		}
	}
} as const satisfies MessageCatalog;
