import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MarketingMix4p: heading, zones with their guiding hints and labels. */
export const MARKETING_MARKETING_MIX_4P_MESSAGE = {
	id: 'marketing/component/organism/marketing-mix-4p',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		product: 'title',
		productHint: 'hint',
		price: 'title',
		priceHint: 'hint',
		place: 'title',
		placeHint: 'hint',
		promotion: 'title',
		promotionHint: 'hint',
		center: 'label'
	},
	text: {
		en: {
			title: 'Marketing mix 4P',
			description: 'Product, price, place and promotion around one offer.',
			empty: 'Nothing yet',
			product: 'Product',
			productHint: 'What do we sell?',
			price: 'Price',
			priceHint: 'How much and how is it paid?',
			place: 'Place',
			placeHint: 'Where is it bought?',
			promotion: 'Promotion',
			promotionHint: 'How do people learn about it?',
			center: 'Offer'
		},
		ru: {
			title: 'Комплекс маркетинга 4P',
			description: 'Продукт, цена, место и продвижение вокруг одного предложения.',
			empty: 'Пока пусто',
			product: 'Продукт',
			productHint: 'Что мы продаём?',
			price: 'Цена',
			priceHint: 'Сколько и как платят?',
			place: 'Место',
			placeHint: 'Где покупают?',
			promotion: 'Продвижение',
			promotionHint: 'Как о нём узнают?',
			center: 'Предложение'
		}
	}
} as const satisfies MessageCatalog;
