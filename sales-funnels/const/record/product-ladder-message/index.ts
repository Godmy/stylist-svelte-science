import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ProductLadder: Product ladder. */
export const SALES_FUNNELS_PRODUCT_LADDER_MESSAGE = {
	id: 'sales-funnels/component/organism/product-ladder',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		leadMagnet: 'title',
		leadMagnetHint: 'hint',
		tripwire: 'title',
		tripwireHint: 'hint',
		core: 'title',
		coreHint: 'hint',
		upsell: 'title',
		upsellHint: 'hint',
		premium: 'title',
		premiumHint: 'hint'
	},
	text: {
		en: {
			title: 'Product ladder',
			description: 'From a free entry product to the premium offer; fewer buyers at each step.',
			empty: 'Nothing yet',
			leadMagnet: 'Lead magnet',
			leadMagnetHint: 'Free, in exchange for contacts',
			tripwire: 'Tripwire',
			tripwireHint: 'Cheap first purchase',
			core: 'Core product',
			coreHint: 'The main offer',
			upsell: 'Upsell',
			upsellHint: 'More value for more money',
			premium: 'Premium',
			premiumHint: 'Top-tier, few buyers'
		},
		ru: {
			title: 'Продуктовая линейка',
			description:
				'От бесплатного входа к премиальному предложению; на каждой ступени покупателей меньше.',
			empty: 'Пока пусто',
			leadMagnet: 'Лид-магнит',
			leadMagnetHint: 'Бесплатно, в обмен на контакт',
			tripwire: 'Трипваер',
			tripwireHint: 'Недорогая первая покупка',
			core: 'Основной продукт',
			coreHint: 'Главное предложение',
			upsell: 'Апсейл',
			upsellHint: 'Больше ценности за большие деньги',
			premium: 'Премиум',
			premiumHint: 'Высший уровень, немного покупателей'
		}
	}
} as const satisfies MessageCatalog;
