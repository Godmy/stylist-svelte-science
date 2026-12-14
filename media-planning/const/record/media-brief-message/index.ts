import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of MediaBrief: Media brief. */
export const MEDIA_PLANNING_MEDIA_BRIEF_MESSAGE = {
	id: 'media-planning/component/organism/media-brief',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		objective: 'title',
		objectiveHint: 'hint',
		audience: 'title',
		audienceHint: 'hint',
		geography: 'title',
		geographyHint: 'hint',
		period: 'title',
		periodHint: 'hint',
		budget: 'title',
		budgetHint: 'hint',
		kpi: 'title',
		kpiHint: 'hint',
		creative: 'title',
		creativeHint: 'hint',
		mandatory: 'title',
		mandatoryHint: 'hint'
	},
	text: {
		en: {
			title: 'Media brief',
			description: 'What the media plan must achieve and within which limits.',
			empty: 'Nothing yet',
			objective: 'Objective',
			objectiveHint: 'Business and communication goal',
			audience: 'Target audience',
			audienceHint: 'Who we must reach',
			geography: 'Geography',
			geographyHint: 'Where',
			period: 'Period',
			periodHint: 'When and how long',
			budget: 'Budget',
			budgetHint: 'How much and with what limits',
			kpi: 'KPI',
			kpiHint: 'How success is measured',
			creative: 'Creative',
			creativeHint: 'Formats and assets available',
			mandatory: 'Mandatory',
			mandatoryHint: 'Required or forbidden channels'
		},
		ru: {
			title: 'Медиабриф',
			description: 'Чего должен достичь медиаплан и в каких рамках.',
			empty: 'Пока пусто',
			objective: 'Цель',
			objectiveHint: 'Бизнес- и коммуникационная цель',
			audience: 'Целевая аудитория',
			audienceHint: 'Кого нужно охватить',
			geography: 'География',
			geographyHint: 'Где',
			period: 'Период',
			periodHint: 'Когда и как долго',
			budget: 'Бюджет',
			budgetHint: 'Сколько и с какими ограничениями',
			kpi: 'KPI',
			kpiHint: 'Как измеряем успех',
			creative: 'Креатив',
			creativeHint: 'Доступные форматы и материалы',
			mandatory: 'Обязательное',
			mandatoryHint: 'Обязательные или запрещённые каналы'
		}
	}
} as const satisfies MessageCatalog;
