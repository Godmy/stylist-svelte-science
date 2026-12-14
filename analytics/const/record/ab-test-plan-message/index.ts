import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of AbTestPlan: A/B test plan. */
export const ANALYTICS_AB_TEST_PLAN_MESSAGE = {
	id: 'analytics/component/organism/ab-test-plan',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		baseline: 'label',
		mde: 'label',
		dailyVisitors: 'label',
		variants: 'label',
		sample: 'label',
		total: 'label',
		days: 'label'
	},
	text: {
		en: {
			title: 'A/B test plan',
			description: 'Sample size and duration for 95% confidence and 80% power.',
			empty: 'Nothing yet',
			baseline: 'Baseline conversion, %',
			mde: 'Minimum detectable effect, % relative',
			dailyVisitors: 'Visitors per day',
			variants: 'Variants',
			sample: 'Visitors per variant',
			total: 'Visitors in total',
			days: 'Days'
		},
		ru: {
			title: 'План A/B-теста',
			description: 'Размер выборки и длительность при 95% достоверности и 80% мощности.',
			empty: 'Пока пусто',
			baseline: 'Базовая конверсия, %',
			mde: 'Минимальный эффект, % относительно',
			dailyVisitors: 'Посетителей в день',
			variants: 'Варианты',
			sample: 'Посетителей на вариант',
			total: 'Посетителей всего',
			days: 'Дней'
		}
	}
} as const satisfies MessageCatalog;
