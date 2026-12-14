import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of LeadTypes: Lead types. */
export const COPYWRITING_LEAD_TYPES_MESSAGE = {
	id: 'copywriting/component/organism/lead-types',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		offer: 'title',
		offerHint: 'hint',
		promise: 'title',
		promiseHint: 'hint',
		problemSolution: 'title',
		problemSolutionHint: 'hint',
		bigSecret: 'title',
		bigSecretHint: 'hint',
		proclamation: 'title',
		proclamationHint: 'hint',
		story: 'title',
		storyHint: 'hint'
	},
	text: {
		en: {
			title: 'Lead types',
			description: 'Six ways to open a sales text, from direct to indirect.',
			empty: 'Nothing yet',
			offer: 'Offer',
			offerHint: 'Open with the deal',
			promise: 'Promise',
			promiseHint: 'Open with the big benefit',
			problemSolution: 'Problem–solution',
			problemSolutionHint: 'Open with the pain',
			bigSecret: 'Big secret',
			bigSecretHint: 'Open with a revelation',
			proclamation: 'Proclamation',
			proclamationHint: 'Open with a bold claim',
			story: 'Story',
			storyHint: 'Open with a story'
		},
		ru: {
			title: 'Типы лидов',
			description: 'Шесть способов начать продающий текст — от прямого к косвенному.',
			empty: 'Пока пусто',
			offer: 'Оффер',
			offerHint: 'Начать с предложения',
			promise: 'Обещание',
			promiseHint: 'Начать с главной выгоды',
			problemSolution: 'Проблема–решение',
			problemSolutionHint: 'Начать с боли',
			bigSecret: 'Большой секрет',
			bigSecretHint: 'Начать с открытия',
			proclamation: 'Заявление',
			proclamationHint: 'Начать с громкого утверждения',
			story: 'История',
			storyHint: 'Начать с истории'
		}
	}
} as const satisfies MessageCatalog;
