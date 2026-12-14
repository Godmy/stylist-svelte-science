import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of BuyerPersona: heading, zones with their guiding hints and labels. */
export const MARKETING_BUYER_PERSONA_MESSAGE = {
	id: 'marketing/component/organism/buyer-persona',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		demographics: 'label',
		goals: 'label',
		pains: 'label',
		channels: 'label',
		objections: 'label',
		quote: 'label'
	},
	text: {
		en: {
			title: 'Buyer personas',
			description: 'Who buys, what they want and what stops them.',
			empty: 'Nothing yet',
			demographics: 'Demographics',
			goals: 'Goals',
			pains: 'Pains',
			channels: 'Channels',
			objections: 'Objections',
			quote: 'In their words'
		},
		ru: {
			title: 'Портреты клиентов',
			description: 'Кто покупает, чего хочет и что его останавливает.',
			empty: 'Пока пусто',
			demographics: 'Демография',
			goals: 'Цели',
			pains: 'Боли',
			channels: 'Каналы',
			objections: 'Возражения',
			quote: 'Своими словами'
		}
	}
} as const satisfies MessageCatalog;
