import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of KirkpatrickModel: Kirkpatrick model. */
export const EDUCATION_KIRKPATRICK_MODEL_MESSAGE = {
	id: 'education/component/organism/kirkpatrick-model',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		results: 'title',
		resultsHint: 'hint',
		behavior: 'title',
		behaviorHint: 'hint',
		learning: 'title',
		learningHint: 'hint',
		reaction: 'title',
		reactionHint: 'hint'
	},
	text: {
		en: {
			title: 'Kirkpatrick model',
			description: 'Four levels of training evaluation, results on top.',
			empty: 'Nothing yet',
			results: 'Results',
			resultsHint: 'Did the business outcomes change?',
			behavior: 'Behavior',
			behaviorHint: 'Do they apply it at work?',
			learning: 'Learning',
			learningHint: 'Did they gain knowledge and skills?',
			reaction: 'Reaction',
			reactionHint: 'Did they find it useful?'
		},
		ru: {
			title: 'Модель Киркпатрика',
			description: 'Четыре уровня оценки обучения, результаты наверху.',
			empty: 'Пока пусто',
			results: 'Результаты',
			resultsHint: 'Изменились ли бизнес-показатели?',
			behavior: 'Поведение',
			behaviorHint: 'Применяют ли в работе?',
			learning: 'Обучение',
			learningHint: 'Получили ли знания и навыки?',
			reaction: 'Реакция',
			reactionHint: 'Сочли ли полезным?'
		}
	}
} as const satisfies MessageCatalog;
