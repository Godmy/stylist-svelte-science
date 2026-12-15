import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of CustomerAvatar: Customer avatar. */
export const AUDIENCE_CUSTOMER_AVATAR_MESSAGE = {
	id: 'audience/component/organism/customer-avatar',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		profile: 'title',
		profileHint: 'hint',
		context: 'title',
		contextHint: 'hint',
		goals: 'title',
		goalsHint: 'hint',
		desires: 'title',
		desiresHint: 'hint',
		pains: 'title',
		painsHint: 'hint',
		fears: 'title',
		fearsHint: 'hint',
		objections: 'title',
		objectionsHint: 'hint',
		triggers: 'title',
		triggersHint: 'hint',
		channels: 'title',
		channelsHint: 'hint'
	},
	text: {
		en: {
			title: 'Customer avatar',
			description:
				'One typical customer in detail: who they are, what they want, what stops them and what makes them act.',
			empty: 'Nothing yet',
			profile: 'Profile',
			profileHint: 'Name, age, role, income, family',
			context: 'Day and context',
			contextHint: 'Where and how they live and work',
			goals: 'Goals',
			goalsHint: 'What they want to achieve',
			desires: 'Desires',
			desiresHint: 'The result they dream of',
			pains: 'Pains',
			painsHint: 'What annoys and hurts now',
			fears: 'Fears',
			fearsHint: 'What they are afraid of when buying',
			objections: 'Objections',
			objectionsHint: 'Why they would say no',
			triggers: 'Triggers',
			triggersHint: 'What makes them act now',
			channels: 'Channels',
			channelsHint: 'Where they look and whom they trust'
		},
		ru: {
			title: 'Аватар клиента',
			description:
				'Один типичный клиент в деталях: кто он, чего хочет, что его останавливает и что побуждает действовать.',
			empty: 'Пока пусто',
			profile: 'Профиль',
			profileHint: 'Имя, возраст, роль, доход, семья',
			context: 'День и контекст',
			contextHint: 'Где и как живёт и работает',
			goals: 'Цели',
			goalsHint: 'Чего хочет добиться',
			desires: 'Желания',
			desiresHint: 'О каком результате мечтает',
			pains: 'Боли',
			painsHint: 'Что раздражает и мешает сейчас',
			fears: 'Страхи',
			fearsHint: 'Чего боится при покупке',
			objections: 'Возражения',
			objectionsHint: 'Почему откажется',
			triggers: 'Триггеры',
			triggersHint: 'Что побуждает действовать сейчас',
			channels: 'Каналы',
			channelsHint: 'Где ищет информацию и кому доверяет'
		}
	}
} as const satisfies MessageCatalog;
