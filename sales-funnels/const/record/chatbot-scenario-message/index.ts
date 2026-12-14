import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ChatbotScenario: Chatbot scenario. */
export const SALES_FUNNELS_CHATBOT_SCENARIO_MESSAGE = {
	id: 'sales-funnels/component/organism/chatbot-scenario',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty'
	},
	text: {
		en: {
			title: 'Chatbot scenario',
			description: 'Bot replies branching on the user’s answers.',
			empty: 'Nothing yet'
		},
		ru: {
			title: 'Сценарий чат-бота',
			description: 'Ответы бота, ветвящиеся по ответам пользователя.',
			empty: 'Пока пусто'
		}
	}
} as const satisfies MessageCatalog;
