import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of NorthStarMetric: North Star metric. */
export const ANALYTICS_NORTH_STAR_METRIC_MESSAGE = {
	id: 'analytics/component/organism/north-star-metric',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		breadth: 'title',
		breadthHint: 'hint',
		depth: 'title',
		depthHint: 'hint',
		frequency: 'title',
		frequencyHint: 'hint',
		efficiency: 'title',
		efficiencyHint: 'hint',
		center: 'title'
	},
	text: {
		en: {
			title: 'North Star metric',
			description: 'One metric of delivered value and the inputs that move it.',
			empty: 'Nothing yet',
			breadth: 'Breadth',
			breadthHint: 'How many users get value',
			depth: 'Depth',
			depthHint: 'How much value each gets',
			frequency: 'Frequency',
			frequencyHint: 'How often they get it',
			efficiency: 'Efficiency',
			efficiencyHint: 'How fast they get it',
			center: 'North Star'
		},
		ru: {
			title: 'Метрика «Полярная звезда»',
			description: 'Одна метрика ценности для клиента и входные метрики, которые её двигают.',
			empty: 'Пока пусто',
			breadth: 'Ширина',
			breadthHint: 'Сколько пользователей получают ценность',
			depth: 'Глубина',
			depthHint: 'Сколько ценности получает каждый',
			frequency: 'Частота',
			frequencyHint: 'Как часто получают',
			efficiency: 'Эффективность',
			efficiencyHint: 'Как быстро получают',
			center: 'Полярная звезда'
		}
	}
} as const satisfies MessageCatalog;
