import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Moodboard: Moodboard. */
export const VISUAL_DESIGN_MOODBOARD_MESSAGE = {
	id: 'visual-design/component/organism/moodboard',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		colors: 'title',
		colorsHint: 'hint',
		typography: 'title',
		typographyHint: 'hint',
		imagery: 'title',
		imageryHint: 'hint',
		textures: 'title',
		texturesHint: 'hint',
		references: 'title',
		referencesHint: 'hint',
		keywords: 'title',
		keywordsHint: 'hint'
	},
	text: {
		en: {
			title: 'Moodboard',
			description: 'References that set the visual direction.',
			empty: 'Nothing yet',
			colors: 'Colors',
			colorsHint: 'Palette and mood',
			typography: 'Typography',
			typographyHint: 'Typefaces and pairing',
			imagery: 'Imagery',
			imageryHint: 'Photo and illustration style',
			textures: 'Textures',
			texturesHint: 'Materials and surfaces',
			references: 'References',
			referencesHint: 'Brands and works we like',
			keywords: 'Keywords',
			keywordsHint: 'Words that describe the feeling'
		},
		ru: {
			title: 'Мудборд',
			description: 'Референсы, задающие визуальное направление.',
			empty: 'Пока пусто',
			colors: 'Цвета',
			colorsHint: 'Палитра и настроение',
			typography: 'Типографика',
			typographyHint: 'Шрифты и пары',
			imagery: 'Изображения',
			imageryHint: 'Стиль фото и иллюстраций',
			textures: 'Фактуры',
			texturesHint: 'Материалы и поверхности',
			references: 'Референсы',
			referencesHint: 'Бренды и работы, которые нравятся',
			keywords: 'Ключевые слова',
			keywordsHint: 'Слова, описывающие ощущение'
		}
	}
} as const satisfies MessageCatalog;
