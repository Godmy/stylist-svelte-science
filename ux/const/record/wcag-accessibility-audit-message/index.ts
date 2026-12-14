import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of WcagAccessibilityAudit: WCAG accessibility audit. */
export const UX_WCAG_ACCESSIBILITY_AUDIT_MESSAGE = {
	id: 'ux/component/organism/wcag-accessibility-audit',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		perceivable: 'title',
		perceivableHint: 'hint',
		operable: 'title',
		operableHint: 'hint',
		understandable: 'title',
		understandableHint: 'hint',
		robust: 'title',
		robustHint: 'hint',
		average: 'label'
	},
	text: {
		en: {
			title: 'WCAG accessibility audit',
			description: 'Rate the four WCAG principles from 1 to 5.',
			empty: 'Nothing yet',
			perceivable: 'Perceivable',
			perceivableHint: 'Text alternatives, captions, contrast',
			operable: 'Operable',
			operableHint: 'Keyboard, enough time, no seizures',
			understandable: 'Understandable',
			understandableHint: 'Readable, predictable, input help',
			robust: 'Robust',
			robustHint: 'Works with assistive technology',
			average: 'Average score'
		},
		ru: {
			title: 'Аудит доступности по WCAG',
			description: 'Оцените четыре принципа WCAG от 1 до 5.',
			empty: 'Пока пусто',
			perceivable: 'Воспринимаемость',
			perceivableHint: 'Альтернативный текст, субтитры, контраст',
			operable: 'Управляемость',
			operableHint: 'Клавиатура, достаточно времени, без вспышек',
			understandable: 'Понятность',
			understandableHint: 'Читаемость, предсказуемость, помощь при вводе',
			robust: 'Надёжность',
			robustHint: 'Работает с ассистивными технологиями',
			average: 'Средняя оценка'
		}
	}
} as const satisfies MessageCatalog;
