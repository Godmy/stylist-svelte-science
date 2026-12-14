import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of SpectralAbsorptionLine. */
export const CHEMISTRY_SPECTRAL_ABSORPTION_LINE_MESSAGE = {
	id: 'chemistry/component/atom/spectral-absorption-line',
	role: {
		title: 'hint',
		label: 'aria-label'
	},
	text: {
		en: {
			title: '{label}: {value} nm',
			label: '{label}, {value} nanometers'
		},
		ru: {
			title: '{label}: {value} нм',
			label: '{label}, {value} нанометров'
		}
	}
} as const satisfies MessageCatalog;
