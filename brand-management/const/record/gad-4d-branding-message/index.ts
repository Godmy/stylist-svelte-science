import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Gad4dBranding: 4D branding (Thomas Gad). */
export const BRAND_MANAGEMENT_GAD_4D_BRANDING_MESSAGE = {
	id: 'brand-management/component/organism/gad-4d-branding',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		functional: 'title',
		functionalHint: 'hint',
		social: 'title',
		socialHint: 'hint',
		mental: 'title',
		mentalHint: 'hint',
		spiritual: 'title',
		spiritualHint: 'hint',
		center: 'title'
	},
	text: {
		en: {
			title: '4D branding (Thomas Gad)',
			description: 'The brand in four dimensions of the customer’s mind.',
			empty: 'Nothing yet',
			functional: 'Functional',
			functionalHint: 'What does it do better?',
			social: 'Social',
			socialHint: 'Which group does it connect me with?',
			mental: 'Mental',
			mentalHint: 'How does it change how I think and feel?',
			spiritual: 'Spiritual',
			spiritualHint: 'Which bigger idea does it serve?',
			center: 'Brand'
		},
		ru: {
			title: '4D-брендинг (Томас Гэд)',
			description: 'Бренд в четырёх измерениях сознания потребителя.',
			empty: 'Пока пусто',
			functional: 'Функциональное',
			functionalHint: 'Что продукт делает лучше?',
			social: 'Социальное',
			socialHint: 'С какой группой он меня объединяет?',
			mental: 'Ментальное',
			mentalHint: 'Как меняет мышление и самоощущение?',
			spiritual: 'Духовное',
			spiritualHint: 'Какой большой идее служит?',
			center: 'Бренд'
		}
	}
} as const satisfies MessageCatalog;
