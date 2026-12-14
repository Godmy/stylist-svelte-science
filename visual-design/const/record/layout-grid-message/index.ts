import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of LayoutGrid: Layout grid. */
export const VISUAL_DESIGN_LAYOUT_GRID_MESSAGE = {
	id: 'visual-design/component/organism/layout-grid',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		width: 'label',
		columns: 'label',
		gutter: 'label',
		margin: 'label',
		content: 'label',
		column: 'label',
		span: 'label'
	},
	text: {
		en: {
			title: 'Layout grid',
			description: 'Column width from the container, columns, gutters and margins.',
			empty: 'Nothing yet',
			width: 'Container width, px',
			columns: 'Columns',
			gutter: 'Gutter, px',
			margin: 'Side margin, px',
			content: 'Content width, px',
			column: 'Column width, px',
			span: 'Half-width span, px'
		},
		ru: {
			title: 'Модульная сетка',
			description: 'Ширина колонки по контейнеру, числу колонок, отступам и полям.',
			empty: 'Пока пусто',
			width: 'Ширина контейнера, px',
			columns: 'Колонки',
			gutter: 'Межколонник, px',
			margin: 'Боковое поле, px',
			content: 'Ширина контента, px',
			column: 'Ширина колонки, px',
			span: 'Половина сетки, px'
		}
	}
} as const satisfies MessageCatalog;
