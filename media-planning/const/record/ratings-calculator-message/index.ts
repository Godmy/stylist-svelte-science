import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of RatingsCalculator: Ratings: GRP, TRP, affinity. */
export const MEDIA_PLANNING_RATINGS_CALCULATOR_MESSAGE = {
	id: 'media-planning/component/organism/ratings-calculator',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		universe: 'label',
		audience: 'label',
		targetUniverse: 'label',
		targetAudience: 'label',
		insertions: 'label',
		rating: 'label',
		targetRating: 'label',
		grp: 'label',
		trp: 'label',
		affinity: 'label'
	},
	text: {
		en: {
			title: 'Ratings: GRP, TRP, affinity',
			description: 'Ratings of one spot and of the whole campaign.',
			empty: 'Nothing yet',
			universe: 'Universe',
			audience: 'Audience of a spot',
			targetUniverse: 'Target universe',
			targetAudience: 'Target audience of a spot',
			insertions: 'Insertions',
			rating: 'Rating',
			targetRating: 'Target rating',
			grp: 'GRP',
			trp: 'TRP',
			affinity: 'Affinity'
		},
		ru: {
			title: 'Рейтинги: GRP, TRP, аффинитивность',
			description: 'Рейтинги одного выхода и всей кампании.',
			empty: 'Пока пусто',
			universe: 'Вся аудитория',
			audience: 'Аудитория выхода',
			targetUniverse: 'Целевая аудитория',
			targetAudience: 'Целевая аудитория выхода',
			insertions: 'Количество выходов',
			rating: 'Рейтинг',
			targetRating: 'Целевой рейтинг',
			grp: 'GRP',
			trp: 'TRP',
			affinity: 'Аффинитивность'
		}
	}
} as const satisfies MessageCatalog;
