import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of TrafficAnalytics; the title prop overrides the heading. */
export const MARKETING_TRAFFIC_ANALYTICS_MESSAGE = {
	id: 'marketing/component/organism/traffic-analytics',
	role: {
		title: 'hint',
		'1d': 'value',
		'7d': 'value',
		'30d': 'value',
		'90d': 'value',
		'1y': 'value',
		range: 'aria-label',
		visitors: 'value',
		unique: 'value',
		views: 'action',
		time: 'value',
		bounce: 'value',
		overview: 'title',
		sources: 'title'
	},
	text: {
		en: {
			title: 'Traffic Analytics',
			'1d': 'Last 24 hours',
			'7d': 'Last 7 days',
			'30d': 'Last 30 days',
			'90d': 'Last 90 days',
			'1y': 'Last year',
			range: 'Time range',
			visitors: 'Total Visitors',
			unique: 'Unique Visitors',
			views: 'Page Views',
			time: 'Time on Page',
			bounce: 'Bounce Rate',
			overview: 'Traffic Overview',
			sources: 'Traffic Sources'
		},
		ru: {
			title: 'Аналитика трафика',
			'1d': 'За 24 часа',
			'7d': 'За 7 дней',
			'30d': 'За 30 дней',
			'90d': 'За 90 дней',
			'1y': 'За год',
			range: 'Период',
			visitors: 'Всего посетителей',
			unique: 'Уникальные посетители',
			views: 'Просмотры страниц',
			time: 'Время на странице',
			bounce: 'Отказы',
			overview: 'Обзор трафика',
			sources: 'Источники трафика'
		}
	}
} as const satisfies MessageCatalog;
