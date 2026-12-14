import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of FunnelMap: Funnel map. */
export const SALES_FUNNELS_FUNNEL_MAP_MESSAGE = {
	id: 'sales-funnels/component/organism/funnel-map',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		traffic: 'title',
		trafficHint: 'hint',
		leadMagnet: 'title',
		leadMagnetHint: 'hint',
		tripwire: 'title',
		tripwireHint: 'hint',
		coreOffer: 'title',
		coreOfferHint: 'hint',
		upsell: 'title',
		upsellHint: 'hint',
		retention: 'title',
		retentionHint: 'hint'
	},
	text: {
		en: {
			title: 'Funnel map',
			description: 'Stages from traffic to retention with their metrics.',
			empty: 'Nothing yet',
			traffic: 'Traffic',
			trafficHint: 'Where people come from',
			leadMagnet: 'Lead magnet',
			leadMagnetHint: 'Why they leave contacts',
			tripwire: 'Tripwire',
			tripwireHint: 'The first small purchase',
			coreOffer: 'Core offer',
			coreOfferHint: 'The main sale',
			upsell: 'Upsell',
			upsellHint: 'Raising the average check',
			retention: 'Retention',
			retentionHint: 'Repeat purchases'
		},
		ru: {
			title: 'Карта воронки',
			description: 'Этапы от трафика до удержания с метриками.',
			empty: 'Пока пусто',
			traffic: 'Трафик',
			trafficHint: 'Откуда приходят люди',
			leadMagnet: 'Лид-магнит',
			leadMagnetHint: 'Зачем оставляют контакт',
			tripwire: 'Трипваер',
			tripwireHint: 'Первая небольшая покупка',
			coreOffer: 'Основное предложение',
			coreOfferHint: 'Главная продажа',
			upsell: 'Апсейл',
			upsellHint: 'Рост среднего чека',
			retention: 'Удержание',
			retentionHint: 'Повторные покупки'
		}
	}
} as const satisfies MessageCatalog;
