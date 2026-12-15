import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of EmpathyMap: Empathy map. */
export const AUDIENCE_EMPATHY_MAP_MESSAGE = {
	id: 'audience/component/organism/empathy-map',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		thinkFeel: 'title',
		thinkFeelHint: 'hint',
		see: 'title',
		seeHint: 'hint',
		hear: 'title',
		hearHint: 'hint',
		sayDo: 'title',
		sayDoHint: 'hint',
		pains: 'title',
		painsHint: 'hint',
		gains: 'title',
		gainsHint: 'hint'
	},
	text: {
		en: {
			title: 'Empathy map',
			description:
				'What a person thinks, feels, sees, hears, says and does, and the pains and gains that follow.',
			empty: 'Nothing yet',
			thinkFeel: 'Thinks and feels',
			thinkFeelHint: 'Worries, hopes, what really matters',
			see: 'Sees',
			seeHint: 'Environment, market, what others do',
			hear: 'Hears',
			hearHint: 'Friends, colleagues, influencers',
			sayDo: 'Says and does',
			sayDoHint: 'Behaviour in public, words against actions',
			pains: 'Pains',
			painsHint: 'Fears, frustrations, obstacles',
			gains: 'Gains',
			gainsHint: 'Wants, needs, measures of success'
		},
		ru: {
			title: 'Карта эмпатии',
			description:
				'Что человек думает, чувствует, видит, слышит, говорит и делает, и какие боли и выгоды из этого следуют.',
			empty: 'Пока пусто',
			thinkFeel: 'Думает и чувствует',
			thinkFeelHint: 'Тревоги, надежды, что по-настоящему важно',
			see: 'Видит',
			seeHint: 'Окружение, рынок, что делают другие',
			hear: 'Слышит',
			hearHint: 'Друзья, коллеги, лидеры мнений',
			sayDo: 'Говорит и делает',
			sayDoHint: 'Поведение на людях, слова против поступков',
			pains: 'Боли',
			painsHint: 'Страхи, разочарования, препятствия',
			gains: 'Выгоды',
			gainsHint: 'Желания, потребности, мерило успеха'
		}
	}
} as const satisfies MessageCatalog;
