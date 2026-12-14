import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PasFormula: PAS formula. */
export const COPYWRITING_PAS_FORMULA_MESSAGE = {
	id: 'copywriting/component/organism/pas-formula',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		problem: 'title',
		problemHint: 'hint',
		agitation: 'title',
		agitationHint: 'hint',
		solution: 'title',
		solutionHint: 'hint'
	},
	text: {
		en: {
			title: 'PAS formula',
			description: 'Problem, agitation, solution.',
			empty: 'Nothing yet',
			problem: 'Problem',
			problemHint: 'Name the reader’s problem',
			agitation: 'Agitation',
			agitationHint: 'Show what it costs them',
			solution: 'Solution',
			solutionHint: 'Offer the way out'
		},
		ru: {
			title: 'Формула PAS',
			description: 'Проблема, усиление, решение.',
			empty: 'Пока пусто',
			problem: 'Проблема',
			problemHint: 'Назовите проблему читателя',
			agitation: 'Усиление',
			agitationHint: 'Покажите, чего она стоит',
			solution: 'Решение',
			solutionHint: 'Предложите выход'
		}
	}
} as const satisfies MessageCatalog;
