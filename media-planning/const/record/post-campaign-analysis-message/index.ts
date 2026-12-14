import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PostCampaignAnalysis: Post-campaign analysis. */
export const MEDIA_PLANNING_POST_CAMPAIGN_ANALYSIS_MESSAGE = {
	id: 'media-planning/component/organism/post-campaign-analysis',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		summary: 'label'
	},
	text: {
		en: {
			title: 'Post-campaign analysis',
			description: 'Fact against plan for every KPI.',
			empty: 'Nothing yet',
			summary: 'Average plan fulfilment'
		},
		ru: {
			title: 'Посткампейн-анализ',
			description: 'Факт против плана по каждому KPI.',
			empty: 'Пока пусто',
			summary: 'Среднее выполнение плана'
		}
	}
} as const satisfies MessageCatalog;
