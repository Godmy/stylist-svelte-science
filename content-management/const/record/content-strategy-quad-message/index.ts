import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ContentStrategyQuad: Content strategy quad. */
export const CONTENT_MANAGEMENT_CONTENT_STRATEGY_QUAD_MESSAGE = {
	id: 'content-management/component/organism/content-strategy-quad',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		substance: 'title',
		substanceHint: 'hint',
		structure: 'title',
		structureHint: 'hint',
		workflow: 'title',
		workflowHint: 'hint',
		governance: 'title',
		governanceHint: 'hint',
		contentSide: 'label',
		peopleSide: 'label'
	},
	text: {
		en: {
			title: 'Content strategy quad',
			description: 'Content components and people components around the core strategy.',
			empty: 'Nothing yet',
			substance: 'Substance',
			substanceHint: 'What content and why',
			structure: 'Structure',
			structureHint: 'How it is organised',
			workflow: 'Workflow',
			workflowHint: 'How it is created and published',
			governance: 'Governance',
			governanceHint: 'Who decides and maintains',
			contentSide: 'Content',
			peopleSide: 'People'
		},
		ru: {
			title: 'Квадрат контент-стратегии',
			description: 'Компоненты контента и людей вокруг ядра стратегии.',
			empty: 'Пока пусто',
			substance: 'Суть',
			substanceHint: 'Какой контент и зачем',
			structure: 'Структура',
			structureHint: 'Как он организован',
			workflow: 'Процессы',
			workflowHint: 'Как создаётся и публикуется',
			governance: 'Управление',
			governanceHint: 'Кто решает и поддерживает',
			contentSide: 'Контент',
			peopleSide: 'Люди'
		}
	}
} as const satisfies MessageCatalog;
