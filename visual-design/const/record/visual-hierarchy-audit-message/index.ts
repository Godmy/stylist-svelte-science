import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of VisualHierarchyAudit: Visual hierarchy audit. */
export const VISUAL_DESIGN_VISUAL_HIERARCHY_AUDIT_MESSAGE = {
	id: 'visual-design/component/organism/visual-hierarchy-audit',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		size: 'title',
		sizeHint: 'hint',
		color: 'title',
		colorHint: 'hint',
		contrast: 'title',
		contrastHint: 'hint',
		alignment: 'title',
		alignmentHint: 'hint',
		proximity: 'title',
		proximityHint: 'hint',
		whitespace: 'title',
		whitespaceHint: 'hint',
		repetition: 'title',
		repetitionHint: 'hint',
		average: 'label'
	},
	text: {
		en: {
			title: 'Visual hierarchy audit',
			description: 'Rate the screen from 1 to 5 on each principle.',
			empty: 'Nothing yet',
			size: 'Size',
			sizeHint: 'The most important is the biggest',
			color: 'Color',
			colorHint: 'Accent color marks priority',
			contrast: 'Contrast',
			contrastHint: 'Key elements stand out',
			alignment: 'Alignment',
			alignmentHint: 'Elements share clear lines',
			proximity: 'Proximity',
			proximityHint: 'Related things are close',
			whitespace: 'Whitespace',
			whitespaceHint: 'Space separates groups',
			repetition: 'Repetition',
			repetitionHint: 'Patterns are consistent',
			average: 'Average score'
		},
		ru: {
			title: 'Аудит визуальной иерархии',
			description: 'Оцените экран от 1 до 5 по каждому принципу.',
			empty: 'Пока пусто',
			size: 'Размер',
			sizeHint: 'Главное — самое крупное',
			color: 'Цвет',
			colorHint: 'Акцентный цвет обозначает приоритет',
			contrast: 'Контраст',
			contrastHint: 'Ключевые элементы выделяются',
			alignment: 'Выравнивание',
			alignmentHint: 'Элементы стоят по общим линиям',
			proximity: 'Близость',
			proximityHint: 'Связанное стоит рядом',
			whitespace: 'Воздух',
			whitespaceHint: 'Пустое пространство разделяет группы',
			repetition: 'Повторение',
			repetitionHint: 'Паттерны последовательны',
			average: 'Средняя оценка'
		}
	}
} as const satisfies MessageCatalog;
