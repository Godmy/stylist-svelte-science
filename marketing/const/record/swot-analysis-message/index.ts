import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of SwotAnalysis: heading, zones with their guiding hints and labels. */
export const MARKETING_SWOT_ANALYSIS_MESSAGE = {
	id: 'marketing/component/organism/swot-analysis',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		strengths: 'title',
		strengthsHint: 'hint',
		weaknesses: 'title',
		weaknessesHint: 'hint',
		opportunities: 'title',
		opportunitiesHint: 'hint',
		threats: 'title',
		threatsHint: 'hint',
		internal: 'label',
		external: 'label',
		helpful: 'label',
		harmful: 'label'
	},
	text: {
		en: {
			title: 'SWOT analysis',
			description: 'Internal strengths and weaknesses against external opportunities and threats.',
			empty: 'Nothing yet',
			strengths: 'Strengths',
			strengthsHint: 'What do we do better than others?',
			weaknesses: 'Weaknesses',
			weaknessesHint: 'What holds us back?',
			opportunities: 'Opportunities',
			opportunitiesHint: 'Which trends can we use?',
			threats: 'Threats',
			threatsHint: 'What could hurt us?',
			internal: 'Internal',
			external: 'External',
			helpful: 'Helpful',
			harmful: 'Harmful'
		},
		ru: {
			title: 'SWOT-анализ',
			description: 'Внутренние сильные и слабые стороны против внешних возможностей и угроз.',
			empty: 'Пока пусто',
			strengths: 'Сильные стороны',
			strengthsHint: 'Что мы делаем лучше других?',
			weaknesses: 'Слабые стороны',
			weaknessesHint: 'Что нас сдерживает?',
			opportunities: 'Возможности',
			opportunitiesHint: 'Какие тренды можно использовать?',
			threats: 'Угрозы',
			threatsHint: 'Что может нам навредить?',
			internal: 'Внутренние',
			external: 'Внешние',
			helpful: 'Помогают',
			harmful: 'Мешают'
		}
	}
} as const satisfies MessageCatalog;
