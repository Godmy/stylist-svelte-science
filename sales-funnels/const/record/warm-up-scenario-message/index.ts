import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of WarmUpScenario: Warm-up scenario. */
export const SALES_FUNNELS_WARM_UP_SCENARIO_MESSAGE = {
	id: 'sales-funnels/component/organism/warm-up-scenario',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty'
	},
	text: {
		en: {
			title: 'Warm-up scenario',
			description: 'Touches that warm the audience up, with conditions and pauses.',
			empty: 'Nothing yet'
		},
		ru: {
			title: 'Сценарий прогрева',
			description: 'Касания, которые прогревают аудиторию, с условиями и паузами.',
			empty: 'Пока пусто'
		}
	}
} as const satisfies MessageCatalog;
