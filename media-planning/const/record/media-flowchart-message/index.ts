import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MediaFlowchart: Media flowchart. */
export const MEDIA_PLANNING_MEDIA_FLOWCHART_MESSAGE = {
	id: 'media-planning/component/organism/media-flowchart',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty'
	},
	text: {
		en: {
			title: 'Media flowchart',
			description: 'Channels and flights on a timeline.',
			empty: 'Nothing yet'
		},
		ru: {
			title: 'Медиа-флоучарт',
			description: 'Каналы и флайты на временной шкале.',
			empty: 'Пока пусто'
		}
	}
} as const satisfies MessageCatalog;
