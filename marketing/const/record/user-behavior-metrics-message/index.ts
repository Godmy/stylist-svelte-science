import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default title of UserBehaviorMetrics; the title prop overrides it. */
export const MARKETING_USER_BEHAVIOR_METRICS_MESSAGE = {
	id: 'marketing/component/organism/user-behavior-metrics',
	role: {
		title: 'hint'
	},
	text: {
		en: {
			title: 'User Behavior Metrics'
		},
		ru: {
			title: 'Поведение пользователей'
		}
	}
} as const satisfies MessageCatalog;
