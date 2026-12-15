import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MomTestInterview: Customer interview (The Mom Test). */
export const AUDIENCE_MOM_TEST_INTERVIEW_MESSAGE = {
	id: 'audience/component/organism/mom-test-interview',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		goal: 'title',
		goalHint: 'hint',
		context: 'title',
		contextHint: 'hint',
		problem: 'title',
		problemHint: 'hint',
		solution: 'title',
		solutionHint: 'hint',
		cost: 'title',
		costHint: 'hint',
		commitment: 'title',
		commitmentHint: 'hint'
	},
	text: {
		en: {
			title: 'Customer interview (The Mom Test)',
			description:
				'Questions about past behaviour instead of opinions and promises about the future.',
			empty: 'Nothing yet',
			goal: 'Learning goal',
			goalHint: 'What you must learn from this conversation',
			context: 'Last time',
			contextHint: '“Tell me about the last time you…”',
			problem: 'Problem',
			problemHint: 'What was hardest, and why',
			solution: 'Current solution',
			solutionHint: 'What they use now and what they have tried',
			cost: 'Cost',
			costHint: 'Time, money and nerves the problem takes',
			commitment: 'Next step',
			commitmentHint: 'A commitment: time, reputation or money'
		},
		ru: {
			title: 'Интервью с клиентом (The Mom Test)',
			description: 'Вопросы о прошлом поведении вместо мнений и обещаний о будущем.',
			empty: 'Пока пусто',
			goal: 'Цель интервью',
			goalHint: 'Что нужно узнать из этого разговора',
			context: 'Последний раз',
			contextHint: '«Расскажите, как это было в последний раз…»',
			problem: 'Проблема',
			problemHint: 'Что было сложнее всего и почему',
			solution: 'Текущее решение',
			solutionHint: 'Чем пользуются сейчас и что уже пробовали',
			cost: 'Цена проблемы',
			costHint: 'Сколько времени, денег и нервов она отнимает',
			commitment: 'Следующий шаг',
			commitmentHint: 'Обязательство: время, репутация или деньги'
		}
	}
} as const satisfies MessageCatalog;
