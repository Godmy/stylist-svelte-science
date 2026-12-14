import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of AnsoffMatrix: heading, zones with their guiding hints and labels. */
export const MARKETING_ANSOFF_MATRIX_MESSAGE = {
	id: 'marketing/component/organism/ansoff-matrix',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		penetration: 'title',
		penetrationHint: 'hint',
		productDevelopment: 'title',
		productDevelopmentHint: 'hint',
		marketDevelopment: 'title',
		marketDevelopmentHint: 'hint',
		diversification: 'title',
		diversificationHint: 'hint',
		existingProducts: 'label',
		newProducts: 'label',
		existingMarkets: 'label',
		newMarkets: 'label'
	},
	text: {
		en: {
			title: 'Ansoff matrix',
			description:
				'Growth strategies by product and market novelty; risk grows towards diversification.',
			empty: 'Nothing yet',
			penetration: 'Market penetration',
			penetrationHint: 'Sell more of what exists to current customers',
			productDevelopment: 'Product development',
			productDevelopmentHint: 'New products for current customers',
			marketDevelopment: 'Market development',
			marketDevelopmentHint: 'Current products for new markets',
			diversification: 'Diversification',
			diversificationHint: 'New products for new markets',
			existingProducts: 'Existing products',
			newProducts: 'New products',
			existingMarkets: 'Existing markets',
			newMarkets: 'New markets'
		},
		ru: {
			title: 'Матрица Ансоффа',
			description: 'Стратегии роста по новизне продукта и рынка; риск растёт к диверсификации.',
			empty: 'Пока пусто',
			penetration: 'Проникновение на рынок',
			penetrationHint: 'Продавать больше текущим клиентам',
			productDevelopment: 'Развитие продукта',
			productDevelopmentHint: 'Новые продукты для текущих клиентов',
			marketDevelopment: 'Развитие рынка',
			marketDevelopmentHint: 'Текущие продукты на новых рынках',
			diversification: 'Диверсификация',
			diversificationHint: 'Новые продукты на новых рынках',
			existingProducts: 'Текущие продукты',
			newProducts: 'Новые продукты',
			existingMarkets: 'Текущие рынки',
			newMarkets: 'Новые рынки'
		}
	}
} as const satisfies MessageCatalog;
