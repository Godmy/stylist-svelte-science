import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ValueLadder: Value ladder. */
export const SALES_FUNNELS_VALUE_LADDER_MESSAGE = {
	id: 'sales-funnels/component/organism/value-ladder',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		bait: 'title',
		baitHint: 'hint',
		frontend: 'title',
		frontendHint: 'hint',
		middle: 'title',
		middleHint: 'hint',
		backend: 'title',
		backendHint: 'hint',
		continuity: 'title',
		continuityHint: 'hint'
	},
	text: {
		en: {
			title: 'Value ladder',
			description: 'Each step delivers more value at a higher price.',
			empty: 'Nothing yet',
			bait: 'Bait',
			baitHint: 'Free value that attracts',
			frontend: 'Front end',
			frontendHint: 'Low-price entry offer',
			middle: 'Middle',
			middleHint: 'Core paid offer',
			backend: 'Back end',
			backendHint: 'High-ticket offer',
			continuity: 'Continuity',
			continuityHint: 'Recurring payment'
		},
		ru: {
			title: 'Лестница ценности',
			description: 'Каждая ступень даёт больше ценности за большую цену.',
			empty: 'Пока пусто',
			bait: 'Приманка',
			baitHint: 'Бесплатная ценность, которая привлекает',
			frontend: 'Входной продукт',
			frontendHint: 'Недорогое входное предложение',
			middle: 'Средний уровень',
			middleHint: 'Основное платное предложение',
			backend: 'Флагман',
			backendHint: 'Дорогое предложение',
			continuity: 'Подписка',
			continuityHint: 'Регулярный платёж'
		}
	}
} as const satisfies MessageCatalog;
