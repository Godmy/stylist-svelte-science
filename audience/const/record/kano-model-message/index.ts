import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of KanoModel: Kano model. */
export const AUDIENCE_KANO_MODEL_MESSAGE = {
	id: 'audience/component/organism/kano-model',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		mustBe: 'title',
		mustBeHint: 'hint',
		performance: 'title',
		performanceHint: 'hint',
		attractive: 'title',
		attractiveHint: 'hint',
		indifferent: 'title',
		indifferentHint: 'hint',
		reverse: 'title',
		reverseHint: 'hint',
		questionable: 'title',
		questionableHint: 'hint'
	},
	text: {
		en: {
			title: 'Kano model',
			description: 'Features sorted by how their presence and absence change satisfaction.',
			empty: 'Nothing yet',
			mustBe: 'Must-be',
			mustBeHint: 'Expected; absence angers, presence goes unnoticed',
			performance: 'Performance',
			performanceHint: 'The more, the better',
			attractive: 'Attractive',
			attractiveHint: 'Delight; absence is not missed',
			indifferent: 'Indifferent',
			indifferentHint: 'Nobody cares either way',
			reverse: 'Reverse',
			reverseHint: 'Some customers dislike them',
			questionable: 'Questionable',
			questionableHint: 'Contradictory answers; ask again'
		},
		ru: {
			title: 'Модель Кано',
			description:
				'Функции, разложенные по тому, как их наличие и отсутствие меняют удовлетворённость.',
			empty: 'Пока пусто',
			mustBe: 'Обязательные',
			mustBeHint: 'Ожидаются; отсутствие злит, наличие не замечают',
			performance: 'Одномерные',
			performanceHint: 'Чем больше, тем лучше',
			attractive: 'Привлекательные',
			attractiveHint: 'Восхищают; отсутствия не замечают',
			indifferent: 'Безразличные',
			indifferentHint: 'Никому не важны',
			reverse: 'Обратные',
			reverseHint: 'Части клиентов мешают',
			questionable: 'Сомнительные',
			questionableHint: 'Противоречивые ответы; переспросить'
		}
	}
} as const satisfies MessageCatalog;
