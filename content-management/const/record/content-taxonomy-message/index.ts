import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ContentTaxonomy: Content taxonomy. */
export const CONTENT_MANAGEMENT_CONTENT_TAXONOMY_MESSAGE = {
	id: 'content-management/component/organism/content-taxonomy',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		descriptionField: 'label',
		tagsField: 'label'
	},
	text: {
		en: {
			title: 'Content taxonomy',
			description: 'Categories with their scope and tags.',
			empty: 'Nothing yet',
			descriptionField: 'Scope',
			tagsField: 'Tags'
		},
		ru: {
			title: 'Таксономия контента',
			description: 'Категории с описанием и тегами.',
			empty: 'Пока пусто',
			descriptionField: 'Охват',
			tagsField: 'Теги'
		}
	}
} as const satisfies MessageCatalog;
