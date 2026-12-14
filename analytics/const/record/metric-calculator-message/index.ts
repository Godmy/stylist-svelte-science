import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MetricCalculator: group captions and the placeholder of a value that cannot be computed. */
export const ANALYTICS_METRIC_CALCULATOR_MESSAGE = {
	id: 'analytics/component/organism/metric-calculator',
	role: {
		inputs: 'title',
		results: 'title',
		unavailable: 'empty'
	},
	text: {
		en: { inputs: 'Inputs', results: 'Results', unavailable: '—' },
		ru: { inputs: 'Исходные данные', results: 'Результат', unavailable: '—' }
	}
} as const satisfies MessageCatalog;
