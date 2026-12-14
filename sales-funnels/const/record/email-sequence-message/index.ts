import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of EmailSequence: Email sequence. */
export const SALES_FUNNELS_EMAIL_SEQUENCE_MESSAGE = {
	id: 'sales-funnels/component/organism/email-sequence',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty'
	},
	text: {
		en: {
			title: 'Email sequence',
			description: 'Letters with send conditions and delays.',
			empty: 'Nothing yet'
		},
		ru: {
			title: 'Email-цепочка',
			description: 'Письма с условиями отправки и задержками.',
			empty: 'Пока пусто'
		}
	}
} as const satisfies MessageCatalog;
