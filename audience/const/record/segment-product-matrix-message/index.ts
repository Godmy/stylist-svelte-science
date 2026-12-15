import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of SegmentProductMatrix: Segment × product matrix. */
export const AUDIENCE_SEGMENT_PRODUCT_MATRIX_MESSAGE = {
	id: 'audience/component/organism/segment-product-matrix',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		core: 'title',
		coreHint: 'hint',
		growth: 'title',
		growthHint: 'hint',
		none: 'title',
		noneHint: 'hint',
		segments: 'label',
		products: 'label'
	},
	text: {
		en: {
			title: 'Segment × product matrix',
			description: 'Which product serves which segment: the core offer, growth bets and gaps.',
			empty: 'Nothing yet',
			core: 'Core offer',
			coreHint: 'The product the segment buys from us now',
			growth: 'Growth bet',
			growthHint: 'A fit worth testing or developing',
			none: 'Not offered',
			noneHint: 'No fit, or a gap to check',
			segments: 'Segments',
			products: 'Products'
		},
		ru: {
			title: 'Матрица «сегменты × продукты»',
			description: 'Какой продукт какому сегменту: основное предложение, ставки на рост и пробелы.',
			empty: 'Пока пусто',
			core: 'Основное предложение',
			coreHint: 'Продукт, который сегмент покупает у нас сейчас',
			growth: 'Ставка на рост',
			growthHint: 'Сочетание, которое стоит проверить или развить',
			none: 'Не предлагаем',
			noneHint: 'Нет соответствия или пробел, который стоит проверить',
			segments: 'Сегменты',
			products: 'Продукты'
		}
	}
} as const satisfies MessageCatalog;
