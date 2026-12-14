import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of GadBrandCode: Brand code (Thomas Gad). */
export const BRAND_MANAGEMENT_GAD_BRAND_CODE_MESSAGE = {
	id: 'brand-management/component/organism/gad-brand-code',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		product: 'title',
		productHint: 'hint',
		positioning: 'title',
		positioningHint: 'hint',
		style: 'title',
		styleHint: 'hint',
		mission: 'title',
		missionHint: 'hint',
		vision: 'title',
		visionHint: 'hint',
		values: 'title',
		valuesHint: 'hint',
		center: 'title'
	},
	text: {
		en: {
			title: 'Brand code (Thomas Gad)',
			description: 'Six elements that define the brand from the inside.',
			empty: 'Nothing yet',
			product: 'Product',
			productHint: 'What do we offer?',
			positioning: 'Positioning',
			positioningHint: 'Why are we different?',
			style: 'Style',
			styleHint: 'How do we look and speak?',
			mission: 'Mission',
			missionHint: 'Why do we exist?',
			vision: 'Vision',
			visionHint: 'Where are we going?',
			values: 'Values',
			valuesHint: 'What do we believe in?',
			center: 'Brand'
		},
		ru: {
			title: 'Код бренда (Томас Гэд)',
			description: 'Шесть элементов, которые определяют бренд изнутри.',
			empty: 'Пока пусто',
			product: 'Продукт',
			productHint: 'Что мы предлагаем?',
			positioning: 'Позиционирование',
			positioningHint: 'Чем мы отличаемся?',
			style: 'Стиль',
			styleHint: 'Как мы выглядим и говорим?',
			mission: 'Миссия',
			missionHint: 'Зачем мы существуем?',
			vision: 'Видение',
			visionHint: 'Куда мы движемся?',
			values: 'Ценности',
			valuesHint: 'Во что мы верим?',
			center: 'Бренд'
		}
	}
} as const satisfies MessageCatalog;
