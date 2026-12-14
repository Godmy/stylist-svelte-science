import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ContentMatrix: Content marketing matrix. */
export const CONTENT_MANAGEMENT_CONTENT_MATRIX_MESSAGE = {
	id: 'content-management/component/organism/content-matrix',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		entertain: 'title',
		entertainHint: 'hint',
		educate: 'title',
		educateHint: 'hint',
		inspire: 'title',
		inspireHint: 'hint',
		convince: 'title',
		convinceHint: 'hint',
		emotional: 'label',
		rational: 'label',
		awareness: 'label',
		purchase: 'label'
	},
	text: {
		en: {
			title: 'Content marketing matrix',
			description: 'Content by its appeal and by the stage it serves.',
			empty: 'Nothing yet',
			entertain: 'Entertain',
			entertainHint: 'Games, quizzes, viral video',
			educate: 'Educate',
			educateHint: 'Guides, articles, reports',
			inspire: 'Inspire',
			inspireHint: 'Stories, reviews, community',
			convince: 'Convince',
			convinceHint: 'Demos, calculators, cases',
			emotional: 'Emotional',
			rational: 'Rational',
			awareness: 'Awareness',
			purchase: 'Purchase'
		},
		ru: {
			title: 'Матрица контент-маркетинга',
			description: 'Контент по типу воздействия и этапу, которому он служит.',
			empty: 'Пока пусто',
			entertain: 'Развлекать',
			entertainHint: 'Игры, тесты, вирусное видео',
			educate: 'Обучать',
			educateHint: 'Гайды, статьи, отчёты',
			inspire: 'Вдохновлять',
			inspireHint: 'Истории, отзывы, сообщество',
			convince: 'Убеждать',
			convinceHint: 'Демо, калькуляторы, кейсы',
			emotional: 'Эмоциональный',
			rational: 'Рациональный',
			awareness: 'Осведомлённость',
			purchase: 'Покупка'
		}
	}
} as const satisfies MessageCatalog;
