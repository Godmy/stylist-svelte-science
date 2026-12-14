import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ContentPlan: Content plan. */
export const CONTENT_MANAGEMENT_CONTENT_PLAN_MESSAGE = {
	id: 'content-management/component/organism/content-plan',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty'
	},
	text: {
		en: {
			title: 'Content plan',
			description: 'Pieces of content on a timeline.',
			empty: 'Nothing yet'
		},
		ru: {
			title: 'Контент-план',
			description: 'Материалы на временной шкале.',
			empty: 'Пока пусто'
		}
	}
} as const satisfies MessageCatalog;
