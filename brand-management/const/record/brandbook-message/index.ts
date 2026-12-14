import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Brandbook: Brandbook. */
export const BRAND_MANAGEMENT_BRANDBOOK_MESSAGE = {
	id: 'brand-management/component/organism/brandbook',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		logo: 'title',
		logoHint: 'hint',
		colors: 'title',
		colorsHint: 'hint',
		typography: 'title',
		typographyHint: 'hint',
		iconography: 'title',
		iconographyHint: 'hint',
		imagery: 'title',
		imageryHint: 'hint',
		voice: 'title',
		voiceHint: 'hint',
		layouts: 'title',
		layoutsHint: 'hint',
		applications: 'title',
		applicationsHint: 'hint'
	},
	text: {
		en: {
			title: 'Brandbook',
			description: 'Sections of the brand guidelines.',
			empty: 'Nothing yet',
			logo: 'Logo',
			logoHint: 'Versions, clear space, misuse',
			colors: 'Colors',
			colorsHint: 'Primary and secondary palettes',
			typography: 'Typography',
			typographyHint: 'Typefaces and hierarchy',
			iconography: 'Iconography',
			iconographyHint: 'Icon style and grid',
			imagery: 'Imagery',
			imageryHint: 'Photo and illustration style',
			voice: 'Voice',
			voiceHint: 'How the brand writes',
			layouts: 'Layouts',
			layoutsHint: 'Grids and compositions',
			applications: 'Applications',
			applicationsHint: 'Packaging, signage, digital'
		},
		ru: {
			title: 'Брендбук',
			description: 'Разделы руководства по бренду.',
			empty: 'Пока пусто',
			logo: 'Логотип',
			logoHint: 'Версии, охранное поле, ошибки',
			colors: 'Цвета',
			colorsHint: 'Основная и дополнительная палитры',
			typography: 'Типографика',
			typographyHint: 'Шрифты и иерархия',
			iconography: 'Иконография',
			iconographyHint: 'Стиль и сетка иконок',
			imagery: 'Изображения',
			imageryHint: 'Стиль фото и иллюстраций',
			voice: 'Голос',
			voiceHint: 'Как бренд пишет',
			layouts: 'Макеты',
			layoutsHint: 'Сетки и композиции',
			applications: 'Носители',
			applicationsHint: 'Упаковка, навигация, цифровые каналы'
		}
	}
} as const satisfies MessageCatalog;
