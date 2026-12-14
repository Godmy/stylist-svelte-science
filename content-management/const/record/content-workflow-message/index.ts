import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ContentWorkflow: Content workflow. */
export const CONTENT_MANAGEMENT_CONTENT_WORKFLOW_MESSAGE = {
	id: 'content-management/component/organism/content-workflow',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		idea: 'title',
		draft: 'title',
		review: 'title',
		approved: 'title',
		published: 'title'
	},
	text: {
		en: {
			title: 'Content workflow',
			description: 'Pieces of content by production stage.',
			empty: 'Nothing yet',
			idea: 'Idea',
			draft: 'Draft',
			review: 'Review',
			approved: 'Approved',
			published: 'Published'
		},
		ru: {
			title: 'Процесс работы с контентом',
			description: 'Материалы по этапам производства.',
			empty: 'Пока пусто',
			idea: 'Идея',
			draft: 'Черновик',
			review: 'Редактура',
			approved: 'Согласовано',
			published: 'Опубликовано'
		}
	}
} as const satisfies MessageCatalog;
