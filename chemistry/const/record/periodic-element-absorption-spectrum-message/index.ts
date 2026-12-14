import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PeriodicElementAbsorptionSpectrum. */
export const CHEMISTRY_PERIODIC_ELEMENT_ABSORPTION_SPECTRUM_MESSAGE = {
	id: 'chemistry/component/organism/periodic-element-absorption-spectrum',
	role: {
		eyebrow: 'value',
		title: 'title',
		line: 'content'
	},
	text: {
		en: {
			eyebrow: 'absorption',
			title: 'Spectral lines',
			line: '{label} - {value} nm'
		},
		ru: {
			eyebrow: 'поглощение',
			title: 'Спектральные линии',
			line: '{label} — {value} нм'
		}
	}
} as const satisfies MessageCatalog;
