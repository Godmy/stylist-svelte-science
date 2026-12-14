import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MarketingMix7p: heading, zones with their guiding hints and labels. */
export const MARKETING_MARKETING_MIX_7P_MESSAGE = {
	id: 'marketing/component/organism/marketing-mix-7p',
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
		people: 'title',
		peopleHint: 'hint',
		process: 'title',
		processHint: 'hint',
		physicalEvidence: 'title',
		physicalEvidenceHint: 'hint',
		center: 'label'
	},
	text: {
		en: {
			title: 'Marketing mix 7P',
			description: 'The service mix: 4P plus people, process and physical evidence.',
			empty: 'Nothing yet',
			product: 'Product',
			productHint: 'What do we sell?',
			price: 'Price',
			priceHint: 'How much and how is it paid?',
			place: 'Place',
			placeHint: 'Where is it bought?',
			promotion: 'Promotion',
			promotionHint: 'How do people learn about it?',
			people: 'People',
			peopleHint: 'Who delivers the service?',
			process: 'Process',
			processHint: 'How is it delivered?',
			physicalEvidence: 'Physical evidence',
			physicalEvidenceHint: 'What proves the quality?',
			center: 'Service'
		},
		ru: {
			title: 'Комплекс маркетинга 7P',
			description: 'Комплекс для услуг: 4P плюс люди, процесс и физическое окружение.',
			empty: 'Пока пусто',
			product: 'Продукт',
			productHint: 'Что мы продаём?',
			price: 'Цена',
			priceHint: 'Сколько и как платят?',
			place: 'Место',
			placeHint: 'Где покупают?',
			promotion: 'Продвижение',
			promotionHint: 'Как о нём узнают?',
			people: 'Люди',
			peopleHint: 'Кто оказывает услугу?',
			process: 'Процесс',
			processHint: 'Как услуга оказывается?',
			physicalEvidence: 'Физическое окружение',
			physicalEvidenceHint: 'Что подтверждает качество?',
			center: 'Услуга'
		}
	}
} as const satisfies MessageCatalog;
