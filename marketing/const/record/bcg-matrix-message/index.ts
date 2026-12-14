import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of BcgMatrix: heading, zones with their guiding hints and labels. */
export const MARKETING_BCG_MATRIX_MESSAGE = {
	id: 'marketing/component/organism/bcg-matrix',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		star: 'title',
		starHint: 'hint',
		question: 'title',
		questionHint: 'hint',
		cow: 'title',
		cowHint: 'hint',
		dog: 'title',
		dogHint: 'hint',
		highGrowth: 'label',
		lowGrowth: 'label',
		highShare: 'label',
		lowShare: 'label',
		marketShare: 'label',
		marketGrowth: 'label'
	},
	text: {
		en: {
			title: 'BCG matrix',
			description: 'Products by relative market share and market growth.',
			empty: 'Nothing yet',
			star: 'Stars',
			starHint: 'Invest to keep leadership',
			question: 'Question marks',
			questionHint: 'Invest selectively or exit',
			cow: 'Cash cows',
			cowHint: 'Harvest cash for the portfolio',
			dog: 'Dogs',
			dogHint: 'Reposition or divest',
			highGrowth: 'High growth',
			lowGrowth: 'Low growth',
			highShare: 'High share',
			lowShare: 'Low share',
			marketShare: 'Relative market share',
			marketGrowth: 'Market growth'
		},
		ru: {
			title: 'Матрица BCG',
			description: 'Продукты по относительной доле рынка и росту рынка.',
			empty: 'Пока пусто',
			star: 'Звёзды',
			starHint: 'Инвестировать, чтобы удержать лидерство',
			question: 'Трудные дети',
			questionHint: 'Инвестировать выборочно или уходить',
			cow: 'Дойные коровы',
			cowHint: 'Собирать деньги для портфеля',
			dog: 'Собаки',
			dogHint: 'Перепозиционировать или выводить',
			highGrowth: 'Высокий рост',
			lowGrowth: 'Низкий рост',
			highShare: 'Высокая доля',
			lowShare: 'Низкая доля',
			marketShare: 'Относительная доля рынка',
			marketGrowth: 'Рост рынка'
		}
	}
} as const satisfies MessageCatalog;
