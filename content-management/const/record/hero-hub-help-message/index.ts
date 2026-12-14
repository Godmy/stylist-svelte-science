import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of HeroHubHelp: Hero · Hub · Help. */
export const CONTENT_MANAGEMENT_HERO_HUB_HELP_MESSAGE = {
	id: 'content-management/component/organism/hero-hub-help',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		hero: 'title',
		heroHint: 'hint',
		hub: 'title',
		hubHint: 'hint',
		help: 'title',
		helpHint: 'hint'
	},
	text: {
		en: {
			title: 'Hero · Hub · Help',
			description:
				'Rare big moments on top, regular content in the middle, evergreen help at the base.',
			empty: 'Nothing yet',
			hero: 'Hero',
			heroHint: 'Big campaigns, a few times a year',
			hub: 'Hub',
			hubHint: 'Regular series that bring people back',
			help: 'Help',
			helpHint: 'Answers people search for every day'
		},
		ru: {
			title: 'Hero · Hub · Help',
			description:
				'Редкие большие события наверху, регулярный контент в середине, полезная база внизу.',
			empty: 'Пока пусто',
			hero: 'Hero',
			heroHint: 'Большие кампании несколько раз в год',
			hub: 'Hub',
			hubHint: 'Регулярные рубрики, ради которых возвращаются',
			help: 'Help',
			helpHint: 'Ответы, которые ищут каждый день'
		}
	}
} as const satisfies MessageCatalog;
