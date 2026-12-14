import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of SamModel: SAM model. */
export const EDUCATION_SAM_MODEL_MESSAGE = {
	id: 'education/component/organism/sam-model',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		preparation: 'title',
		preparationHint: 'hint',
		iterativeDesign: 'title',
		iterativeDesignHint: 'hint',
		iterativeDevelopment: 'title',
		iterativeDevelopmentHint: 'hint'
	},
	text: {
		en: {
			title: 'SAM model',
			description: 'Successive approximation: short iterations instead of one long pass.',
			empty: 'Nothing yet',
			preparation: 'Preparation',
			preparationHint: 'Gather information, savvy start',
			iterativeDesign: 'Iterative design',
			iterativeDesignHint: 'Design, prototype, review',
			iterativeDevelopment: 'Iterative development',
			iterativeDevelopmentHint: 'Develop, implement, evaluate'
		},
		ru: {
			title: 'Модель SAM',
			description:
				'Последовательное приближение: короткие итерации вместо одного длинного прохода.',
			empty: 'Пока пусто',
			preparation: 'Подготовка',
			preparationHint: 'Сбор информации, стартовая сессия',
			iterativeDesign: 'Итеративный дизайн',
			iterativeDesignHint: 'Дизайн, прототип, обзор',
			iterativeDevelopment: 'Итеративная разработка',
			iterativeDevelopmentHint: 'Разработка, внедрение, оценка'
		}
	}
} as const satisfies MessageCatalog;
