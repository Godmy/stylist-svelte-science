import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of FrameworkGuide: disclosure, groups, facts, statuses and levels. */
export const MARKETING_FRAMEWORK_GUIDE_MESSAGE = {
	id: 'marketing/component/organism/framework-guide',
	role: {
		about: 'action',
		reference: 'title',
		practice: 'title',
		sources: 'title',
		related: 'label',
		author: 'label',
		updated: 'status',
		languages: 'label',
		loading: 'status',
		unavailable: 'empty',
		draft: 'value',
		reviewed: 'value',
		outdated: 'value',
		basic: 'value',
		intermediate: 'value',
		advanced: 'value'
	},
	text: {
		en: {
			about: 'About the method and how to apply it',
			reference: 'Reference',
			practice: 'Practice',
			sources: 'Sources',
			related: 'Related',
			author: 'Author',
			updated: 'Updated {date}',
			languages: 'Languages',
			loading: 'Loading…',
			unavailable: 'No notes for this method yet.',
			draft: 'Draft',
			reviewed: 'Reviewed',
			outdated: 'Needs review',
			basic: 'Basic',
			intermediate: 'Intermediate',
			advanced: 'Advanced'
		},
		ru: {
			about: 'О методе и как его применять',
			reference: 'Справка',
			practice: 'Практика',
			sources: 'Источники',
			related: 'Связанные',
			author: 'Автор',
			updated: 'Обновлено {date}',
			languages: 'Языки',
			loading: 'Загрузка…',
			unavailable: 'Описания этого метода пока нет.',
			draft: 'Черновик',
			reviewed: 'Проверено',
			outdated: 'Нужна проверка',
			basic: 'Базовый',
			intermediate: 'Средний',
			advanced: 'Продвинутый'
		}
	}
} as const satisfies MessageCatalog;
