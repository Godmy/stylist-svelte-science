import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PestleAnalysis: heading, zones with their guiding hints and labels. */
export const MARKETING_PESTLE_ANALYSIS_MESSAGE = {
	id: 'marketing/component/organism/pestle-analysis',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		political: 'title',
		politicalHint: 'hint',
		economic: 'title',
		economicHint: 'hint',
		social: 'title',
		socialHint: 'hint',
		technological: 'title',
		technologicalHint: 'hint',
		legal: 'title',
		legalHint: 'hint',
		environmental: 'title',
		environmentalHint: 'hint'
	},
	text: {
		en: {
			title: 'PESTLE analysis',
			description: 'Macro-environment factors that shape the market.',
			empty: 'Nothing yet',
			political: 'Political',
			politicalHint: 'Policy, regulation pressure, stability',
			economic: 'Economic',
			economicHint: 'Growth, inflation, purchasing power',
			social: 'Social',
			socialHint: 'Demographics, values, habits',
			technological: 'Technological',
			technologicalHint: 'New technologies and platforms',
			legal: 'Legal',
			legalHint: 'Laws, licences, compliance',
			environmental: 'Environmental',
			environmentalHint: 'Climate, resources, sustainability'
		},
		ru: {
			title: 'PESTLE-анализ',
			description: 'Факторы макросреды, которые формируют рынок.',
			empty: 'Пока пусто',
			political: 'Политические',
			politicalHint: 'Политика, давление регуляторов, стабильность',
			economic: 'Экономические',
			economicHint: 'Рост, инфляция, покупательная способность',
			social: 'Социальные',
			socialHint: 'Демография, ценности, привычки',
			technological: 'Технологические',
			technologicalHint: 'Новые технологии и платформы',
			legal: 'Правовые',
			legalHint: 'Законы, лицензии, комплаенс',
			environmental: 'Экологические',
			environmentalHint: 'Климат, ресурсы, устойчивость'
		}
	}
} as const satisfies MessageCatalog;
