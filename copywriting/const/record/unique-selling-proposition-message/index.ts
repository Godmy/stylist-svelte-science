import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of UniqueSellingProposition: Unique selling proposition. */
export const COPYWRITING_UNIQUE_SELLING_PROPOSITION_MESSAGE = {
	id: 'copywriting/component/organism/unique-selling-proposition',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		audience: 'title',
		audienceHint: 'hint',
		problem: 'title',
		problemHint: 'hint',
		benefit: 'title',
		benefitHint: 'hint',
		proof: 'title',
		proofHint: 'hint',
		usp: 'title',
		uspHint: 'hint'
	},
	text: {
		en: {
			title: 'Unique selling proposition',
			description: 'One promise competitors cannot or do not make.',
			empty: 'Nothing yet',
			audience: 'Audience',
			audienceHint: 'Who exactly is it for?',
			problem: 'Problem',
			problemHint: 'Which pain does it remove?',
			benefit: 'Benefit',
			benefitHint: 'The single strongest benefit',
			proof: 'Proof',
			proofHint: 'Why should they believe it?',
			usp: 'USP',
			uspHint: 'The proposition in one sentence'
		},
		ru: {
			title: 'Уникальное торговое предложение',
			description: 'Одно обещание, которого не дают конкуренты.',
			empty: 'Пока пусто',
			audience: 'Аудитория',
			audienceHint: 'Для кого именно?',
			problem: 'Проблема',
			problemHint: 'Какую боль снимает?',
			benefit: 'Выгода',
			benefitHint: 'Одна самая сильная выгода',
			proof: 'Доказательство',
			proofHint: 'Почему этому стоит верить?',
			usp: 'УТП',
			uspHint: 'Предложение одной фразой'
		}
	}
} as const satisfies MessageCatalog;
