import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of OdcFormula: ODC formula. */
export const COPYWRITING_ODC_FORMULA_MESSAGE = {
	id: 'copywriting/component/organism/odc-formula',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		offer: 'title',
		offerHint: 'hint',
		deadline: 'title',
		deadlineHint: 'hint',
		call: 'title',
		callHint: 'hint'
	},
	text: {
		en: {
			title: 'ODC formula',
			description: 'Offer, deadline, call to action.',
			empty: 'Nothing yet',
			offer: 'Offer',
			offerHint: 'A specific benefit-driven proposal',
			deadline: 'Deadline',
			deadlineHint: 'Time limit of the offer',
			call: 'Call to action',
			callHint: 'One clear action'
		},
		ru: {
			title: 'Формула ОДП',
			description: 'Оффер, дедлайн, призыв к действию.',
			empty: 'Пока пусто',
			offer: 'Оффер',
			offerHint: 'Конкретное выгодное предложение',
			deadline: 'Дедлайн',
			deadlineHint: 'Ограничение по времени',
			call: 'Призыв',
			callHint: 'Одно понятное действие'
		}
	}
} as const satisfies MessageCatalog;
