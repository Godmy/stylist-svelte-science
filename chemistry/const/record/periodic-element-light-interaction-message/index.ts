import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Section labels of PeriodicElementLightInteraction; the texts themselves are element data. */
export const CHEMISTRY_PERIODIC_ELEMENT_LIGHT_INTERACTION_MESSAGE = {
	id: 'chemistry/component/molecule/periodic-element-light-interaction',
	role: {
		eyebrow: 'value',
		title: 'title',
		signature: 'action',
		absorption: 'value',
		activation: 'value',
		photoresponse: 'value',
		lines: 'title',
		applications: 'title'
	},
	text: {
		en: {
			eyebrow: 'light interaction',
			title: 'Spectrum, absorption, activation',
			signature: 'Spectral signature',
			absorption: 'Absorption',
			activation: 'Activation',
			photoresponse: 'Photoresponse',
			lines: 'Diagnostic lines',
			applications: 'Applications'
		},
		ru: {
			eyebrow: 'взаимодействие со светом',
			title: 'Спектр, поглощение, возбуждение',
			signature: 'Спектральная подпись',
			absorption: 'Поглощение',
			activation: 'Возбуждение',
			photoresponse: 'Фотоотклик',
			lines: 'Диагностические линии',
			applications: 'Применение'
		}
	}
} as const satisfies MessageCatalog;
