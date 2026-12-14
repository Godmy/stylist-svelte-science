import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PeriodicElement. */
export const CHEMISTRY_PERIODIC_ELEMENT_MESSAGE = {
	id: 'chemistry/component/atom/periodic-element',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: '{name}, atomic number {number}'
		},
		ru: {
			label: '{name}, атомный номер {number}'
		}
	}
} as const satisfies MessageCatalog;
