import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PublishingCadence: Channel regularity. */
export const PUBLISHING_PUBLISHING_CADENCE_MESSAGE = {
	id: 'publishing/component/organism/publishing-cadence',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		summary: 'label',
		hint: 'hint',
		noFrequency: 'hint'
	},
	text: {
		en: {
			title: 'Channel regularity',
			description:
				'Releases in the plan against what the media plan frequency requires for the period.',
			empty: 'No channels',
			summary: 'Plan fulfilment',
			hint: 'Published {published} of {required} required',
			noFrequency: 'No frequency set'
		},
		ru: {
			title: 'Регулярность по каналам',
			description: 'Выходы в плане против того, что требует периодичность медиаплана за период.',
			empty: 'Нет каналов',
			summary: 'Выполнение плана',
			hint: 'Опубликовано {published} из {required} нужных',
			noFrequency: 'Периодичность не задана'
		}
	}
} as const satisfies MessageCatalog;
