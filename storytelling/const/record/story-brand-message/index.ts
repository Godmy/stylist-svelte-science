import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of StoryBrand: StoryBrand. */
export const STORYTELLING_STORY_BRAND_MESSAGE = {
	id: 'storytelling/component/organism/story-brand',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		character: 'title',
		characterHint: 'hint',
		problem: 'title',
		problemHint: 'hint',
		guide: 'title',
		guideHint: 'hint',
		plan: 'title',
		planHint: 'hint',
		callToAction: 'title',
		callToActionHint: 'hint',
		success: 'title',
		successHint: 'hint',
		failure: 'title',
		failureHint: 'hint'
	},
	text: {
		en: {
			title: 'StoryBrand',
			description: 'The customer is the hero, the brand is the guide.',
			empty: 'Nothing yet',
			character: 'A character',
			characterHint: 'What does the hero want?',
			problem: 'Has a problem',
			problemHint: 'External, internal, philosophical',
			guide: 'Meets a guide',
			guideHint: 'Empathy and authority',
			plan: 'Who gives a plan',
			planHint: 'Three simple steps',
			callToAction: 'And calls to action',
			callToActionHint: 'Direct and transitional',
			success: 'That ends in success',
			successHint: 'What life looks like after',
			failure: 'And helps avoid failure',
			failureHint: 'What is at stake'
		},
		ru: {
			title: 'StoryBrand',
			description: 'Клиент — герой, бренд — проводник.',
			empty: 'Пока пусто',
			character: 'Герой',
			characterHint: 'Чего хочет герой?',
			problem: 'Сталкивается с проблемой',
			problemHint: 'Внешней, внутренней, философской',
			guide: 'Встречает проводника',
			guideHint: 'Эмпатия и авторитет',
			plan: 'Который даёт план',
			planHint: 'Три простых шага',
			callToAction: 'И призывает к действию',
			callToActionHint: 'Прямой и переходный призыв',
			success: 'Что ведёт к успеху',
			successHint: 'Какой станет жизнь',
			failure: 'И помогает избежать провала',
			failureHint: 'Что поставлено на карту'
		}
	}
} as const satisfies MessageCatalog;
