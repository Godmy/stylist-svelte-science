import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ConversionFunnel; the title prop overrides the heading. */
export const MARKETING_CONVERSION_FUNNEL_MESSAGE = {
	id: 'marketing/component/molecule/conversion-funnel',
	role: {
		title: 'hint',
		ofInitial: 'value',
		conversion: 'value',
		dropoff: 'value'
	},
	text: {
		en: {
			title: 'Conversion Funnel',
			ofInitial: '({percent} of initial)',
			conversion: 'Conversion: {percent}',
			dropoff: '(Dropoff: {percent})'
		},
		ru: {
			title: 'Воронка конверсии',
			ofInitial: '({percent} от начала)',
			conversion: 'Конверсия: {percent}',
			dropoff: '(Отток: {percent})'
		}
	}
} as const satisfies MessageCatalog;
