import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default call to action of PromoBanner; the cta prop overrides it. */
export const MARKETING_PROMO_BANNER_MESSAGE = {
	id: 'marketing/component/atom/promo-banner',
	role: {
		cta: 'value'
	},
	text: {
		en: {
			cta: 'Learn More'
		},
		ru: {
			cta: 'Подробнее'
		}
	}
} as const satisfies MessageCatalog;
