import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ContentCalendar: Content calendar. */
export const CONTENT_MANAGEMENT_CONTENT_CALENDAR_MESSAGE = {
	id: 'content-management/component/organism/content-calendar',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty'
	},
	text: {
		en: {
			title: 'Content calendar',
			description: 'Publications grouped by month.',
			empty: 'Nothing yet'
		},
		ru: {
			title: 'Календарь публикаций',
			description: 'Публикации по месяцам.',
			empty: 'Пока пусто'
		}
	}
} as const satisfies MessageCatalog;
