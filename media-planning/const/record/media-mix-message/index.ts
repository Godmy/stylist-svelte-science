import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MediaMix: Media mix. */
export const MEDIA_PLANNING_MEDIA_MIX_MESSAGE = {
	id: 'media-planning/component/organism/media-mix',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		summary: 'label'
	},
	text: {
		en: {
			title: 'Media mix',
			description: 'Share of the budget by channel, in percent.',
			empty: 'Nothing yet',
			summary: 'Average share'
		},
		ru: {
			title: 'Медиамикс',
			description: 'Доля бюджета по каналам, в процентах.',
			empty: 'Пока пусто',
			summary: 'Средняя доля'
		}
	}
} as const satisfies MessageCatalog;
