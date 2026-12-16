import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PublishingChain: Publishing chain. */
export const PUBLISHING_PUBLISHING_CHAIN_MESSAGE = {
	id: 'publishing/component/organism/publishing-chain',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		mediaPlan: 'title',
		mediaPlanHint: 'hint',
		contentPlan: 'title',
		contentPlanHint: 'hint',
		publication: 'title',
		publicationHint: 'hint',
		placement: 'title',
		placementHint: 'hint',
		goals: 'status',
		audiences: 'status',
		channels: 'status',
		topics: 'status',
		items: 'status',
		incomplete: 'status',
		publications: 'status',
		released: 'status',
		placements: 'status'
	},
	text: {
		en: {
			title: 'Publishing chain',
			description: 'From goals and topics to publications and their placements in channels.',
			empty: 'Nothing yet',
			mediaPlan: 'Media plan',
			mediaPlanHint: 'Goals, audiences, channels, frequency, metrics',
			contentPlan: 'Content plan',
			contentPlanHint: 'Topics, rubrics, formats, dates, owners',
			publication: 'Publications',
			publicationHint: 'Text, photos, video, sources',
			placement: 'Placements',
			placementHint: 'Versions of a material in the blog, Telegram and other channels',
			goals: 'Goals: {count}',
			audiences: 'Audiences: {count}',
			channels: 'Channels: {count}',
			topics: 'Topics: {count}',
			items: 'Planned: {count}',
			incomplete: 'Without all five answers: {count}',
			publications: 'Materials: {count}',
			released: 'Published: {count}',
			placements: 'Placements: {count}'
		},
		ru: {
			title: 'Издательская цепочка',
			description: 'От целей и тем к публикациям и их размещениям в каналах.',
			empty: 'Пока пусто',
			mediaPlan: 'Медиаплан',
			mediaPlanHint: 'Цели, аудитории, каналы, периодичность, показатели',
			contentPlan: 'Контент-план',
			contentPlanHint: 'Темы, рубрики, форматы, сроки, ответственные',
			publication: 'Публикации',
			publicationHint: 'Текст, фотографии, видео, источники',
			placement: 'Размещения',
			placementHint: 'Адаптации материала для блога, Telegram и других площадок',
			goals: 'Цели: {count}',
			audiences: 'Аудитории: {count}',
			channels: 'Каналы: {count}',
			topics: 'Темы: {count}',
			items: 'В плане: {count}',
			incomplete: 'Без всех пяти ответов: {count}',
			publications: 'Материалы: {count}',
			released: 'Опубликовано: {count}',
			placements: 'Размещения: {count}'
		}
	}
} as const satisfies MessageCatalog;
