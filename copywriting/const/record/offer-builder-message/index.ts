import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of OfferBuilder: Offer builder. */
export const COPYWRITING_OFFER_BUILDER_MESSAGE = {
	id: 'copywriting/component/organism/offer-builder',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		product: 'title',
		productHint: 'hint',
		price: 'title',
		priceHint: 'hint',
		bonuses: 'title',
		bonusesHint: 'hint',
		guarantee: 'title',
		guaranteeHint: 'hint',
		deadline: 'title',
		deadlineHint: 'hint',
		scarcity: 'title',
		scarcityHint: 'hint'
	},
	text: {
		en: {
			title: 'Offer builder',
			description: 'Parts of an offer that is hard to refuse.',
			empty: 'Nothing yet',
			product: 'Product',
			productHint: 'What exactly they get',
			price: 'Price',
			priceHint: 'Price and payment terms',
			bonuses: 'Bonuses',
			bonusesHint: 'What is added for free',
			guarantee: 'Guarantee',
			guaranteeHint: 'How the risk is removed',
			deadline: 'Deadline',
			deadlineHint: 'Why decide now',
			scarcity: 'Scarcity',
			scarcityHint: 'What is limited'
		},
		ru: {
			title: 'Конструктор оффера',
			description: 'Части предложения, от которого трудно отказаться.',
			empty: 'Пока пусто',
			product: 'Продукт',
			productHint: 'Что именно получают',
			price: 'Цена',
			priceHint: 'Цена и условия оплаты',
			bonuses: 'Бонусы',
			bonusesHint: 'Что добавляется бесплатно',
			guarantee: 'Гарантия',
			guaranteeHint: 'Как снимается риск',
			deadline: 'Дедлайн',
			deadlineHint: 'Почему решать сейчас',
			scarcity: 'Ограничение',
			scarcityHint: 'Что ограничено'
		}
	}
} as const satisfies MessageCatalog;
