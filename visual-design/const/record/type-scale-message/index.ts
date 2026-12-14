import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of TypeScale: Type scale. */
export const VISUAL_DESIGN_TYPE_SCALE_MESSAGE = {
	id: 'visual-design/component/organism/type-scale',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		base: 'label',
		ratio: 'label',
		small: 'label',
		body: 'label',
		h4: 'label',
		h3: 'label',
		h2: 'label',
		h1: 'label'
	},
	text: {
		en: {
			title: 'Type scale',
			description: 'Font sizes from a base size and a modular ratio.',
			empty: 'Nothing yet',
			base: 'Base size, px',
			ratio: 'Ratio',
			small: 'Small',
			body: 'Body',
			h4: 'H4',
			h3: 'H3',
			h2: 'H2',
			h1: 'H1'
		},
		ru: {
			title: 'Типографическая шкала',
			description: 'Размеры шрифта от базового размера и модульного коэффициента.',
			empty: 'Пока пусто',
			base: 'Базовый размер, px',
			ratio: 'Коэффициент',
			small: 'Мелкий',
			body: 'Основной',
			h4: 'H4',
			h3: 'H3',
			h2: 'H2',
			h1: 'H1'
		}
	}
} as const satisfies MessageCatalog;
