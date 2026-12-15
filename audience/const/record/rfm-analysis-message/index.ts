import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of RfmAnalysis: RFM analysis. */
export const AUDIENCE_RFM_ANALYSIS_MESSAGE = {
	id: 'audience/component/organism/rfm-analysis',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		champions: 'title',
		championsHint: 'hint',
		loyal: 'title',
		loyalHint: 'hint',
		potential: 'title',
		potentialHint: 'hint',
		newcomers: 'title',
		newcomersHint: 'hint',
		attention: 'title',
		attentionHint: 'hint',
		atRisk: 'title',
		atRiskHint: 'hint',
		cannotLose: 'title',
		cannotLoseHint: 'hint',
		hibernating: 'title',
		hibernatingHint: 'hint',
		lost: 'title',
		lostHint: 'hint'
	},
	text: {
		en: {
			title: 'RFM analysis',
			description:
				'Customers grouped by recency, frequency and monetary value of purchases; highlight the segments to work with.',
			empty: 'Nothing yet',
			champions: 'Champions',
			championsHint: 'Bought recently, often and a lot',
			loyal: 'Loyal',
			loyalHint: 'Buy regularly, respond to offers',
			potential: 'Potential loyalists',
			potentialHint: 'Recent, bought more than once',
			newcomers: 'New customers',
			newcomersHint: 'First purchase recently',
			attention: 'Need attention',
			attentionHint: 'Average on all three, slipping',
			atRisk: 'At risk',
			atRiskHint: 'Bought often and a lot, but long ago',
			cannotLose: 'Cannot lose',
			cannotLoseHint: 'Best customers who stopped buying',
			hibernating: 'Hibernating',
			hibernatingHint: 'Rare, small and old purchases',
			lost: 'Lost',
			lostHint: 'Lowest on all three'
		},
		ru: {
			title: 'RFM-анализ',
			description:
				'Клиенты, сгруппированные по давности, частоте и сумме покупок; выбранные сегменты подсвечиваются.',
			empty: 'Пока пусто',
			champions: 'Чемпионы',
			championsHint: 'Покупали недавно, часто и много',
			loyal: 'Лояльные',
			loyalHint: 'Покупают регулярно, откликаются на предложения',
			potential: 'Потенциально лояльные',
			potentialHint: 'Недавние, купили не один раз',
			newcomers: 'Новые',
			newcomersHint: 'Первая покупка недавно',
			attention: 'Требуют внимания',
			attentionHint: 'Средние по всем трём, начинают угасать',
			atRisk: 'В зоне риска',
			atRiskHint: 'Покупали часто и много, но давно',
			cannotLose: 'Нельзя потерять',
			cannotLoseHint: 'Лучшие клиенты, которые перестали покупать',
			hibernating: 'Спящие',
			hibernatingHint: 'Редкие, небольшие и давние покупки',
			lost: 'Потерянные',
			lostHint: 'Низкие по всем трём'
		}
	}
} as const satisfies MessageCatalog;
