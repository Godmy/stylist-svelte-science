import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of CompetencyMap: Competency map. */
export const EDUCATION_COMPETENCY_MAP_MESSAGE = {
	id: 'education/component/organism/competency-map',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		summary: 'label'
	},
	text: {
		en: {
			title: 'Competency map',
			description: 'Current level of each competency on a five-level scale.',
			empty: 'Nothing yet',
			summary: 'Average level'
		},
		ru: {
			title: 'Карта компетенций',
			description: 'Текущий уровень каждой компетенции по пятиуровневой шкале.',
			empty: 'Пока пусто',
			summary: 'Средний уровень'
		}
	}
} as const satisfies MessageCatalog;
