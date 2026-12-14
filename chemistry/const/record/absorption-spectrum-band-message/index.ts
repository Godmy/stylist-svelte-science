import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of AbsorptionSpectrumBand. */
export const CHEMISTRY_ABSORPTION_SPECTRUM_BAND_MESSAGE = {
	id: 'chemistry/component/molecule/absorption-spectrum-band',
	role: {
		label: 'aria-label',
		wavelength: 'value'
	},
	text: {
		en: {
			label: 'Visible absorption spectrum',
			wavelength: '{value} nm'
		},
		ru: {
			label: 'Видимый спектр поглощения',
			wavelength: '{value} нм'
		}
	}
} as const satisfies MessageCatalog;
