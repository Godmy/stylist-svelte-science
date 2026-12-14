import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ValuePropositionCanvas: heading, zones with their guiding hints and labels. */
export const MARKETING_VALUE_PROPOSITION_CANVAS_MESSAGE = {
	id: 'marketing/component/organism/value-proposition-canvas',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		productsServices: 'title',
		productsServicesHint: 'hint',
		gainCreators: 'title',
		gainCreatorsHint: 'hint',
		painRelievers: 'title',
		painRelieversHint: 'hint',
		customerJobs: 'title',
		customerJobsHint: 'hint',
		gains: 'title',
		gainsHint: 'hint',
		pains: 'title',
		painsHint: 'hint'
	},
	text: {
		en: {
			title: 'Value Proposition Canvas',
			description: 'The value map on the left fits the customer profile on the right.',
			empty: 'Nothing yet',
			productsServices: 'Products & services',
			productsServicesHint: 'What we offer',
			gainCreators: 'Gain creators',
			gainCreatorsHint: 'How we create gains',
			painRelievers: 'Pain relievers',
			painRelieversHint: 'How we relieve pains',
			customerJobs: 'Customer jobs',
			customerJobsHint: 'What the customer tries to get done',
			gains: 'Gains',
			gainsHint: 'Outcomes the customer wants',
			pains: 'Pains',
			painsHint: 'Risks and obstacles'
		},
		ru: {
			title: 'Канва ценностного предложения',
			description: 'Карта ценности слева должна совпасть с профилем клиента справа.',
			empty: 'Пока пусто',
			productsServices: 'Продукты и услуги',
			productsServicesHint: 'Что мы предлагаем',
			gainCreators: 'Создатели выгод',
			gainCreatorsHint: 'Как мы создаём выгоды',
			painRelievers: 'Обезболивающие',
			painRelieversHint: 'Как мы снимаем боли',
			customerJobs: 'Задачи клиента',
			customerJobsHint: 'Что клиент пытается сделать',
			gains: 'Выгоды',
			gainsHint: 'Результаты, которых хочет клиент',
			pains: 'Боли',
			painsHint: 'Риски и препятствия'
		}
	}
} as const satisfies MessageCatalog;
