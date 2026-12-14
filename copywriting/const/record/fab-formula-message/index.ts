import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of FabFormula: FAB formula. */
export const COPYWRITING_FAB_FORMULA_MESSAGE = {
	id: 'copywriting/component/organism/fab-formula',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		features: 'title',
		featuresHint: 'hint',
		advantages: 'title',
		advantagesHint: 'hint',
		benefits: 'title',
		benefitsHint: 'hint'
	},
	text: {
		en: {
			title: 'FAB formula',
			description: 'Features, advantages, benefits.',
			empty: 'Nothing yet',
			features: 'Features',
			featuresHint: 'What the product has',
			advantages: 'Advantages',
			advantagesHint: 'What the features make possible',
			benefits: 'Benefits',
			benefitsHint: 'What the customer gains'
		},
		ru: {
			title: 'Формула FAB',
			description: 'Свойства, преимущества, выгоды.',
			empty: 'Пока пусто',
			features: 'Свойства',
			featuresHint: 'Что есть у продукта',
			advantages: 'Преимущества',
			advantagesHint: 'Что эти свойства позволяют',
			benefits: 'Выгоды',
			benefitsHint: 'Что получает клиент'
		}
	}
} as const satisfies MessageCatalog;
