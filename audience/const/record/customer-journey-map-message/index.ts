import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of CustomerJourneyMap: Customer journey map. */
export const AUDIENCE_CUSTOMER_JOURNEY_MAP_MESSAGE = {
	id: 'audience/component/organism/customer-journey-map',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		actions: 'title',
		touchpoints: 'title',
		thoughts: 'title',
		emotions: 'title',
		pains: 'title',
		opportunities: 'title',
		stages: 'label'
	},
	text: {
		en: {
			title: 'Customer journey map',
			description:
				'The path of one persona through the stages: what they do, think and feel, where it hurts and what to improve.',
			empty: '—',
			actions: 'Actions',
			touchpoints: 'Touchpoints',
			thoughts: 'Thoughts',
			emotions: 'Emotions',
			pains: 'Pains',
			opportunities: 'Opportunities',
			stages: 'Stages'
		},
		ru: {
			title: 'Карта пути клиента (CJM)',
			description:
				'Путь одной персоны по этапам: что делает, думает и чувствует, где больно и что улучшить.',
			empty: '—',
			actions: 'Действия',
			touchpoints: 'Точки контакта',
			thoughts: 'Мысли',
			emotions: 'Эмоции',
			pains: 'Боли',
			opportunities: 'Возможности',
			stages: 'Этапы'
		}
	}
} as const satisfies MessageCatalog;
