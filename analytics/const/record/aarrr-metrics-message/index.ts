import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of AarrrMetrics: AARRR pirate metrics. */
export const ANALYTICS_AARRR_METRICS_MESSAGE = {
	id: 'analytics/component/organism/aarrr-metrics',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		acquisition: 'title',
		acquisitionHint: 'hint',
		activation: 'title',
		activationHint: 'hint',
		retention: 'title',
		retentionHint: 'hint',
		referral: 'title',
		referralHint: 'hint',
		revenue: 'title',
		revenueHint: 'hint'
	},
	text: {
		en: {
			title: 'AARRR pirate metrics',
			description: 'Acquisition, activation, retention, referral, revenue with their numbers.',
			empty: 'Nothing yet',
			acquisition: 'Acquisition',
			acquisitionHint: 'How users find us',
			activation: 'Activation',
			activationHint: 'First great experience',
			retention: 'Retention',
			retentionHint: 'Do they come back?',
			referral: 'Referral',
			referralHint: 'Do they tell others?',
			revenue: 'Revenue',
			revenueHint: 'Do they pay?'
		},
		ru: {
			title: 'Пиратские метрики AARRR',
			description: 'Привлечение, активация, удержание, рекомендации, доход с их значениями.',
			empty: 'Пока пусто',
			acquisition: 'Привлечение',
			acquisitionHint: 'Как пользователи нас находят',
			activation: 'Активация',
			activationHint: 'Первый удачный опыт',
			retention: 'Удержание',
			retentionHint: 'Возвращаются ли?',
			referral: 'Рекомендации',
			referralHint: 'Рассказывают ли другим?',
			revenue: 'Доход',
			revenueHint: 'Платят ли?'
		}
	}
} as const satisfies MessageCatalog;
