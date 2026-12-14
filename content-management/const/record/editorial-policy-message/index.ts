import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of EditorialPolicy: Editorial policy. */
export const CONTENT_MANAGEMENT_EDITORIAL_POLICY_MESSAGE = {
	id: 'content-management/component/organism/editorial-policy',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		mission: 'title',
		missionHint: 'hint',
		audience: 'title',
		audienceHint: 'hint',
		voice: 'title',
		voiceHint: 'hint',
		topics: 'title',
		topicsHint: 'hint',
		taboo: 'title',
		tabooHint: 'hint',
		sources: 'title',
		sourcesHint: 'hint',
		corrections: 'title',
		correctionsHint: 'hint'
	},
	text: {
		en: {
			title: 'Editorial policy',
			description: 'Rules every author and editor follows.',
			empty: 'Nothing yet',
			mission: 'Mission',
			missionHint: 'Why the media exists',
			audience: 'Audience',
			audienceHint: 'For whom we write',
			voice: 'Voice',
			voiceHint: 'How we sound',
			topics: 'Topics',
			topicsHint: 'What we write about',
			taboo: 'Taboo',
			tabooHint: 'What we never publish',
			sources: 'Sources',
			sourcesHint: 'How facts are checked',
			corrections: 'Corrections',
			correctionsHint: 'How mistakes are fixed'
		},
		ru: {
			title: 'Редакционная политика',
			description: 'Правила для всех авторов и редакторов.',
			empty: 'Пока пусто',
			mission: 'Миссия',
			missionHint: 'Зачем существует медиа',
			audience: 'Аудитория',
			audienceHint: 'Для кого пишем',
			voice: 'Голос',
			voiceHint: 'Как мы звучим',
			topics: 'Темы',
			topicsHint: 'О чём пишем',
			taboo: 'Табу',
			tabooHint: 'Что не публикуем никогда',
			sources: 'Источники',
			sourcesHint: 'Как проверяем факты',
			corrections: 'Исправления',
			correctionsHint: 'Как исправляем ошибки'
		}
	}
} as const satisfies MessageCatalog;
