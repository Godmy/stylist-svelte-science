import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PeirceSignAnalysis: Peirce sign analysis. */
export const SEMIOTICS_PEIRCE_SIGN_ANALYSIS_MESSAGE = {
	id: 'semiotics/component/organism/peirce-sign-analysis',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		representamen: 'title',
		representamenHint: 'hint',
		object: 'title',
		objectHint: 'hint',
		interpretant: 'title',
		interpretantHint: 'hint',
		center: 'title'
	},
	text: {
		en: {
			title: 'Peirce sign analysis',
			description: 'The sign as a triad: what stands, for what, and for whom.',
			empty: 'Nothing yet',
			representamen: 'Representamen',
			representamenHint: 'The form of the sign',
			object: 'Object',
			objectHint: 'What it refers to',
			interpretant: 'Interpretant',
			interpretantHint: 'The meaning it produces',
			center: 'Sign'
		},
		ru: {
			title: 'Анализ знака по Пирсу',
			description: 'Знак как триада: что замещает, что именно и для кого.',
			empty: 'Пока пусто',
			representamen: 'Репрезентамен',
			representamenHint: 'Форма знака',
			object: 'Объект',
			objectHint: 'На что указывает',
			interpretant: 'Интерпретанта',
			interpretantHint: 'Какой смысл порождает',
			center: 'Знак'
		}
	}
} as const satisfies MessageCatalog;
