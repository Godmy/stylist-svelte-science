import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PorterFiveForces: heading, zones with their guiding hints and labels. */
export const MARKETING_PORTER_FIVE_FORCES_MESSAGE = {
	id: 'marketing/component/organism/porter-five-forces',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		rivalry: 'title',
		rivalryHint: 'hint',
		newEntrants: 'title',
		newEntrantsHint: 'hint',
		buyers: 'title',
		buyersHint: 'hint',
		substitutes: 'title',
		substitutesHint: 'hint',
		suppliers: 'title',
		suppliersHint: 'hint',
		intensity: 'label'
	},
	text: {
		en: {
			title: 'Porter’s five forces',
			description: 'Competitive pressure on the industry from five directions.',
			empty: 'Nothing yet',
			rivalry: 'Competitive rivalry',
			rivalryHint: 'How intense is competition?',
			newEntrants: 'Threat of new entrants',
			newEntrantsHint: 'How easy is it to enter?',
			buyers: 'Buyer power',
			buyersHint: 'Can customers dictate terms?',
			substitutes: 'Threat of substitutes',
			substitutesHint: 'What else solves the need?',
			suppliers: 'Supplier power',
			suppliersHint: 'Can suppliers dictate terms?',
			intensity: 'Average force intensity'
		},
		ru: {
			title: 'Пять сил Портера',
			description: 'Конкурентное давление на отрасль с пяти сторон.',
			empty: 'Пока пусто',
			rivalry: 'Конкуренция в отрасли',
			rivalryHint: 'Насколько сильна конкуренция?',
			newEntrants: 'Угроза новых игроков',
			newEntrantsHint: 'Насколько легко войти на рынок?',
			buyers: 'Сила покупателей',
			buyersHint: 'Могут ли клиенты диктовать условия?',
			substitutes: 'Угроза заменителей',
			substitutesHint: 'Чем ещё можно закрыть потребность?',
			suppliers: 'Сила поставщиков',
			suppliersHint: 'Могут ли поставщики диктовать условия?',
			intensity: 'Средняя сила давления'
		}
	}
} as const satisfies MessageCatalog;
