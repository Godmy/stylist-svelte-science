import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of GreimasSemioticSquare: Greimas semiotic square. */
export const SEMIOTICS_GREIMAS_SEMIOTIC_SQUARE_MESSAGE = {
	id: 'semiotics/component/organism/greimas-semiotic-square',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		s1: 'title',
		s1Hint: 'hint',
		s2: 'title',
		s2Hint: 'hint',
		notS2: 'title',
		notS2Hint: 'hint',
		notS1: 'title',
		notS1Hint: 'hint',
		contraries: 'label',
		subcontraries: 'label'
	},
	text: {
		en: {
			title: 'Greimas semiotic square',
			description: 'Two opposed terms, their negations and the meanings between them.',
			empty: 'Nothing yet',
			s1: 'S1',
			s1Hint: 'The first term, e.g. life',
			s2: 'S2',
			s2Hint: 'Its contrary, e.g. death',
			notS2: 'not S2',
			notS2Hint: 'Negation of S2, e.g. not death',
			notS1: 'not S1',
			notS1Hint: 'Negation of S1, e.g. not life',
			contraries: 'Contraries',
			subcontraries: 'Subcontraries'
		},
		ru: {
			title: 'Семиотический квадрат Греймаса',
			description: 'Два противоположных понятия, их отрицания и смыслы между ними.',
			empty: 'Пока пусто',
			s1: 'S1',
			s1Hint: 'Первое понятие, например жизнь',
			s2: 'S2',
			s2Hint: 'Противоположное, например смерть',
			notS2: 'не S2',
			notS2Hint: 'Отрицание S2, например не смерть',
			notS1: 'не S1',
			notS1Hint: 'Отрицание S1, например не жизнь',
			contraries: 'Противоположности',
			subcontraries: 'Субпротивоположности'
		}
	}
} as const satisfies MessageCatalog;
