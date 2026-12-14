import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ArgumentMap: Argument map. */
export const STORYTELLING_ARGUMENT_MAP_MESSAGE = {
	id: 'storytelling/component/organism/argument-map',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty'
	},
	text: {
		en: {
			title: 'Argument map',
			description: 'A claim, its reasons and objections as a tree.',
			empty: 'Nothing yet'
		},
		ru: {
			title: 'Карта аргументации',
			description: 'Тезис, доводы и возражения в виде дерева.',
			empty: 'Пока пусто'
		}
	}
} as const satisfies MessageCatalog;
