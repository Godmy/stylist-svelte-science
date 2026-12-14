import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ContentAudit: Content audit. */
export const CONTENT_MANAGEMENT_CONTENT_AUDIT_MESSAGE = {
	id: 'content-management/component/organism/content-audit',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		relevance: 'title',
		relevanceHint: 'hint',
		accuracy: 'title',
		accuracyHint: 'hint',
		readability: 'title',
		readabilityHint: 'hint',
		seo: 'title',
		seoHint: 'hint',
		engagement: 'title',
		engagementHint: 'hint',
		freshness: 'title',
		freshnessHint: 'hint',
		average: 'label'
	},
	text: {
		en: {
			title: 'Content audit',
			description: 'Rate a page or a piece from 1 to 5 on each criterion.',
			empty: 'Nothing yet',
			relevance: 'Relevance',
			relevanceHint: 'Does it match the audience need?',
			accuracy: 'Accuracy',
			accuracyHint: 'Are the facts correct and current?',
			readability: 'Readability',
			readabilityHint: 'Is it easy to scan and read?',
			seo: 'Findability',
			seoHint: 'Can people find it?',
			engagement: 'Engagement',
			engagementHint: 'Do people act on it?',
			freshness: 'Freshness',
			freshnessHint: 'When was it last updated?',
			average: 'Average score'
		},
		ru: {
			title: 'Аудит контента',
			description: 'Оцените страницу или материал от 1 до 5 по каждому критерию.',
			empty: 'Пока пусто',
			relevance: 'Актуальность',
			relevanceHint: 'Отвечает ли потребности аудитории?',
			accuracy: 'Точность',
			accuracyHint: 'Верны ли и свежи факты?',
			readability: 'Читаемость',
			readabilityHint: 'Легко ли читать и сканировать?',
			seo: 'Находимость',
			seoHint: 'Могут ли его найти?',
			engagement: 'Вовлечённость',
			engagementHint: 'Действуют ли люди после него?',
			freshness: 'Свежесть',
			freshnessHint: 'Когда обновлялся?',
			average: 'Средняя оценка'
		}
	}
} as const satisfies MessageCatalog;
