import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of SchwartzAwarenessLevels: Schwartz awareness levels. */
export const COPYWRITING_SCHWARTZ_AWARENESS_LEVELS_MESSAGE = {
	id: 'copywriting/component/organism/schwartz-awareness-levels',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		unaware: 'title',
		unawareHint: 'hint',
		problemAware: 'title',
		problemAwareHint: 'hint',
		solutionAware: 'title',
		solutionAwareHint: 'hint',
		productAware: 'title',
		productAwareHint: 'hint',
		mostAware: 'title',
		mostAwareHint: 'hint'
	},
	text: {
		en: {
			title: 'Schwartz awareness levels',
			description: 'How much the reader knows decides how the text starts.',
			empty: 'Nothing yet',
			unaware: 'Unaware',
			unawareHint: 'Does not know about the problem',
			problemAware: 'Problem aware',
			problemAwareHint: 'Feels the problem, not the solution',
			solutionAware: 'Solution aware',
			solutionAwareHint: 'Knows solutions exist',
			productAware: 'Product aware',
			productAwareHint: 'Knows our product, not convinced',
			mostAware: 'Most aware',
			mostAwareHint: 'Needs only the deal'
		},
		ru: {
			title: 'Уровни осведомлённости по Шварцу',
			description: 'Насколько читатель осведомлён, определяет начало текста.',
			empty: 'Пока пусто',
			unaware: 'Не осознаёт',
			unawareHint: 'Не знает о проблеме',
			problemAware: 'Знает о проблеме',
			problemAwareHint: 'Чувствует проблему, но не знает решения',
			solutionAware: 'Знает о решении',
			solutionAwareHint: 'Знает, что решения существуют',
			productAware: 'Знает о продукте',
			productAwareHint: 'Знает наш продукт, но не убеждён',
			mostAware: 'Полностью осведомлён',
			mostAwareHint: 'Нужно только предложение'
		}
	}
} as const satisfies MessageCatalog;
