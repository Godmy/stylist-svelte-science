import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of UnitEconomics: Unit economics. */
export const ANALYTICS_UNIT_ECONOMICS_MESSAGE = {
	id: 'analytics/component/organism/unit-economics',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		arppu: 'label',
		margin: 'label',
		churn: 'label',
		cac: 'label',
		ltv: 'label',
		ltvCac: 'label',
		payback: 'label',
		lifetime: 'label'
	},
	text: {
		en: {
			title: 'Unit economics',
			description: 'Lifetime value, LTV/CAC and payback of a paying customer.',
			empty: 'Nothing yet',
			arppu: 'Monthly revenue per customer',
			margin: 'Gross margin, %',
			churn: 'Monthly churn, %',
			cac: 'Customer acquisition cost',
			ltv: 'LTV',
			ltvCac: 'LTV / CAC',
			payback: 'Payback, months',
			lifetime: 'Lifetime, months'
		},
		ru: {
			title: 'Юнит-экономика',
			description: 'Пожизненная ценность, LTV/CAC и окупаемость платящего клиента.',
			empty: 'Пока пусто',
			arppu: 'Выручка с клиента в месяц',
			margin: 'Валовая маржа, %',
			churn: 'Отток в месяц, %',
			cac: 'Стоимость привлечения клиента',
			ltv: 'LTV',
			ltvCac: 'LTV / CAC',
			payback: 'Окупаемость, мес.',
			lifetime: 'Время жизни, мес.'
		}
	}
} as const satisfies MessageCatalog;
