import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ContentModel: Content model. */
export const CONTENT_MANAGEMENT_CONTENT_MODEL_MESSAGE = {
	id: 'content-management/component/organism/content-model',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		purposeField: 'label',
		fieldsField: 'label',
		relationsField: 'label'
	},
	text: {
		en: {
			title: 'Content model',
			description: 'Content types with their purpose, fields and relations.',
			empty: 'Nothing yet',
			purposeField: 'Purpose',
			fieldsField: 'Fields',
			relationsField: 'Relations'
		},
		ru: {
			title: 'Контентная модель',
			description: 'Типы контента с назначением, полями и связями.',
			empty: 'Пока пусто',
			purposeField: 'Назначение',
			fieldsField: 'Поля',
			relationsField: 'Связи'
		}
	}
} as const satisfies MessageCatalog;
