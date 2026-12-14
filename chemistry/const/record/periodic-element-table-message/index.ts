import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PeriodicElementTable. */
export const CHEMISTRY_PERIODIC_ELEMENT_TABLE_MESSAGE = {
	id: 'chemistry/component/organism/periodic-element-table',
	role: {
		eyebrow: 'value',
		title: 'title',
		label: 'aria-label'
	},
	text: {
		en: {
			eyebrow: 'science',
			title: 'Periodic table',
			label: 'Periodic table of chemical elements'
		},
		ru: {
			eyebrow: 'наука',
			title: 'Периодическая таблица',
			label: 'Периодическая таблица химических элементов'
		}
	}
} as const satisfies MessageCatalog;
