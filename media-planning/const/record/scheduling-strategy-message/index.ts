import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of SchedulingStrategy: Scheduling strategy. */
export const MEDIA_PLANNING_SCHEDULING_STRATEGY_MESSAGE = {
	id: 'media-planning/component/organism/scheduling-strategy',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		continuity: 'title',
		continuityHint: 'hint',
		flighting: 'title',
		flightingHint: 'hint',
		pulsing: 'title',
		pulsingHint: 'hint'
	},
	text: {
		en: {
			title: 'Scheduling strategy',
			description: 'How the budget is spread over time; highlight the chosen one.',
			empty: 'Nothing yet',
			continuity: 'Continuity',
			continuityHint: 'Even pressure all period',
			flighting: 'Flighting',
			flightingHint: 'Bursts with pauses',
			pulsing: 'Pulsing',
			pulsingHint: 'Constant base with peaks'
		},
		ru: {
			title: 'Стратегия размещения',
			description: 'Как бюджет распределяется во времени; выбранная подсвечивается.',
			empty: 'Пока пусто',
			continuity: 'Непрерывная',
			continuityHint: 'Равномерное давление весь период',
			flighting: 'Флайтовая',
			flightingHint: 'Всплески с паузами',
			pulsing: 'Пульсирующая',
			pulsingHint: 'Постоянная база с пиками'
		}
	}
} as const satisfies MessageCatalog;
