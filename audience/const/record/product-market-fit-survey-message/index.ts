import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ProductMarketFitSurvey: Product-market fit survey (Sean Ellis). */
export const AUDIENCE_PRODUCT_MARKET_FIT_SURVEY_MESSAGE = {
	id: 'audience/component/organism/product-market-fit-survey',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		very: 'label',
		somewhat: 'label',
		not: 'label',
		noLonger: 'label',
		responses: 'label',
		veryShare: 'label',
		notShare: 'label',
		margin: 'label'
	},
	text: {
		en: {
			title: 'Product-market fit survey (Sean Ellis)',
			description:
				'“How would you feel if you could no longer use the product?” 40% “very disappointed” is the benchmark.',
			empty: 'Nothing yet',
			very: 'Very disappointed',
			somewhat: 'Somewhat disappointed',
			not: 'Not disappointed',
			noLonger: 'No longer use it',
			responses: 'Answers counted',
			veryShare: '“Very disappointed”',
			notShare: '“Not disappointed”',
			margin: 'Above the 40% benchmark, points'
		},
		ru: {
			title: 'Опрос product-market fit (Шон Эллис)',
			description:
				'«Что вы почувствуете, если больше не сможете пользоваться продуктом?» Ориентир — 40% «очень расстроюсь».',
			empty: 'Пока пусто',
			very: 'Очень расстроюсь',
			somewhat: 'Немного расстроюсь',
			not: 'Не расстроюсь',
			noLonger: 'Уже не пользуюсь',
			responses: 'Учтено ответов',
			veryShare: '«Очень расстроюсь»',
			notShare: '«Не расстроюсь»',
			margin: 'Выше ориентира 40%, п. п.'
		}
	}
} as const satisfies MessageCatalog;
