import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of CostMetricsCalculator: Cost metrics: CPM, CPP, CPC, CPA. */
export const MEDIA_PLANNING_COST_METRICS_CALCULATOR_MESSAGE = {
	id: 'media-planning/component/organism/cost-metrics-calculator',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		cost: 'label',
		impressions: 'label',
		grp: 'label',
		clicks: 'label',
		conversions: 'label',
		cpm: 'label',
		cpp: 'label',
		cpc: 'label',
		cpa: 'label',
		ctr: 'label',
		cr: 'label'
	},
	text: {
		en: {
			title: 'Cost metrics: CPM, CPP, CPC, CPA',
			description: 'What a thousand contacts, a rating point, a click and an action cost.',
			empty: 'Nothing yet',
			cost: 'Cost',
			impressions: 'Impressions',
			grp: 'GRP',
			clicks: 'Clicks',
			conversions: 'Actions',
			cpm: 'CPM',
			cpp: 'CPP',
			cpc: 'CPC',
			cpa: 'CPA',
			ctr: 'CTR',
			cr: 'Conversion rate'
		},
		ru: {
			title: 'Стоимостные метрики: CPM, CPP, CPC, CPA',
			description: 'Сколько стоят тысяча контактов, пункт рейтинга, клик и действие.',
			empty: 'Пока пусто',
			cost: 'Бюджет',
			impressions: 'Показы',
			grp: 'GRP',
			clicks: 'Клики',
			conversions: 'Целевые действия',
			cpm: 'CPM',
			cpp: 'CPP',
			cpc: 'CPC',
			cpa: 'CPA',
			ctr: 'CTR',
			cr: 'Конверсия'
		}
	}
} as const satisfies MessageCatalog;
