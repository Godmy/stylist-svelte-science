import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of FunnelUnitEconomics: Funnel unit economics. */
export const SALES_FUNNELS_FUNNEL_UNIT_ECONOMICS_MESSAGE = {
	id: 'sales-funnels/component/organism/funnel-unit-economics',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		visitors: 'label',
		leadRate: 'label',
		saleRate: 'label',
		averageCheck: 'label',
		margin: 'label',
		budget: 'label',
		leads: 'label',
		sales: 'label',
		revenue: 'label',
		grossProfit: 'label',
		cac: 'label',
		romi: 'label'
	},
	text: {
		en: {
			title: 'Funnel unit economics',
			description: 'From traffic and conversions to customer cost and return on marketing.',
			empty: 'Nothing yet',
			visitors: 'Visitors',
			leadRate: 'Visitor → lead, %',
			saleRate: 'Lead → sale, %',
			averageCheck: 'Average check',
			margin: 'Gross margin, %',
			budget: 'Marketing budget',
			leads: 'Leads',
			sales: 'Sales',
			revenue: 'Revenue',
			grossProfit: 'Gross profit',
			cac: 'Customer acquisition cost',
			romi: 'ROMI'
		},
		ru: {
			title: 'Юнит-экономика воронки',
			description: 'От трафика и конверсий к стоимости клиента и окупаемости маркетинга.',
			empty: 'Пока пусто',
			visitors: 'Посетители',
			leadRate: 'Посетитель → лид, %',
			saleRate: 'Лид → продажа, %',
			averageCheck: 'Средний чек',
			margin: 'Валовая маржа, %',
			budget: 'Маркетинговый бюджет',
			leads: 'Лиды',
			sales: 'Продажи',
			revenue: 'Выручка',
			grossProfit: 'Валовая прибыль',
			cac: 'Стоимость привлечения клиента',
			romi: 'ROMI'
		}
	}
} as const satisfies MessageCatalog;
