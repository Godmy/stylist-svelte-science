import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PeriodicElementLegend. */
export const CHEMISTRY_PERIODIC_ELEMENT_LEGEND_MESSAGE = {
	id: 'chemistry/component/molecule/periodic-element-legend',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Element categories'
		},
		ru: {
			label: 'Категории элементов'
		}
	}
} as const satisfies MessageCatalog;
