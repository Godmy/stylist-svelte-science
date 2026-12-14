import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of AddieModel: ADDIE model. */
export const EDUCATION_ADDIE_MODEL_MESSAGE = {
	id: 'education/component/organism/addie-model',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		analysis: 'title',
		analysisHint: 'hint',
		design: 'title',
		designHint: 'hint',
		development: 'title',
		developmentHint: 'hint',
		implementation: 'title',
		implementationHint: 'hint',
		evaluation: 'title',
		evaluationHint: 'hint'
	},
	text: {
		en: {
			title: 'ADDIE model',
			description: 'Five phases of instructional design.',
			empty: 'Nothing yet',
			analysis: 'Analysis',
			analysisHint: 'Needs, audience, goals',
			design: 'Design',
			designHint: 'Objectives, structure, assessment',
			development: 'Development',
			developmentHint: 'Materials and activities',
			implementation: 'Implementation',
			implementationHint: 'Delivery to learners',
			evaluation: 'Evaluation',
			evaluationHint: 'What worked and what to fix'
		},
		ru: {
			title: 'Модель ADDIE',
			description: 'Пять фаз проектирования обучения.',
			empty: 'Пока пусто',
			analysis: 'Анализ',
			analysisHint: 'Потребности, аудитория, цели',
			design: 'Проектирование',
			designHint: 'Цели, структура, оценивание',
			development: 'Разработка',
			developmentHint: 'Материалы и задания',
			implementation: 'Внедрение',
			implementationHint: 'Проведение обучения',
			evaluation: 'Оценка',
			evaluationHint: 'Что сработало и что исправить'
		}
	}
} as const satisfies MessageCatalog;
