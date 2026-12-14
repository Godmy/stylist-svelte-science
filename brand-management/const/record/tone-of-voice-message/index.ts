import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ToneOfVoice: Tone of voice. */
export const BRAND_MANAGEMENT_TONE_OF_VOICE_MESSAGE = {
	id: 'brand-management/component/organism/tone-of-voice',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		humor: 'title',
		humorHint: 'hint',
		formality: 'title',
		formalityHint: 'hint',
		respect: 'title',
		respectHint: 'hint',
		enthusiasm: 'title',
		enthusiasmHint: 'hint',
		average: 'label'
	},
	text: {
		en: {
			title: 'Tone of voice',
			description: 'Four dimensions of tone, each from 1 to 5.',
			empty: 'Nothing yet',
			humor: 'Serious ↔ Funny',
			humorHint: '1 serious, 5 funny',
			formality: 'Casual ↔ Formal',
			formalityHint: '1 casual, 5 formal',
			respect: 'Irreverent ↔ Respectful',
			respectHint: '1 irreverent, 5 respectful',
			enthusiasm: 'Matter-of-fact ↔ Enthusiastic',
			enthusiasmHint: '1 dry, 5 enthusiastic',
			average: 'Average score'
		},
		ru: {
			title: 'Тон коммуникации',
			description: 'Четыре измерения тона, каждое от 1 до 5.',
			empty: 'Пока пусто',
			humor: 'Серьёзный ↔ Весёлый',
			humorHint: '1 — серьёзный, 5 — весёлый',
			formality: 'Неформальный ↔ Официальный',
			formalityHint: '1 — неформальный, 5 — официальный',
			respect: 'Дерзкий ↔ Уважительный',
			respectHint: '1 — дерзкий, 5 — уважительный',
			enthusiasm: 'Сдержанный ↔ Восторженный',
			enthusiasmHint: '1 — сдержанный, 5 — восторженный',
			average: 'Средняя оценка'
		}
	}
} as const satisfies MessageCatalog;
