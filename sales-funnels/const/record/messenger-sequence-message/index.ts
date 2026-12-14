import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MessengerSequence: Messenger sequence. */
export const SALES_FUNNELS_MESSENGER_SEQUENCE_MESSAGE = {
	id: 'sales-funnels/component/organism/messenger-sequence',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty'
	},
	text: {
		en: {
			title: 'Messenger sequence',
			description: 'Messages with triggers and delays.',
			empty: 'Nothing yet'
		},
		ru: {
			title: 'Цепочка в мессенджере',
			description: 'Сообщения с триггерами и задержками.',
			empty: 'Пока пусто'
		}
	}
} as const satisfies MessageCatalog;
