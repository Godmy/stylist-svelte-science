import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PesoModel: PESO model. */
export const MEDIA_PLANNING_PESO_MODEL_MESSAGE = {
	id: 'media-planning/component/organism/peso-model',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		paid: 'title',
		paidHint: 'hint',
		earned: 'title',
		earnedHint: 'hint',
		shared: 'title',
		sharedHint: 'hint',
		owned: 'title',
		ownedHint: 'hint'
	},
	text: {
		en: {
			title: 'PESO model',
			description: 'Paid, earned, shared and owned media.',
			empty: 'Nothing yet',
			paid: 'Paid',
			paidHint: 'Ads, sponsorship, paid placements',
			earned: 'Earned',
			earnedHint: 'Press, reviews, word of mouth',
			shared: 'Shared',
			sharedHint: 'Social media and communities',
			owned: 'Owned',
			ownedHint: 'Website, blog, newsletter'
		},
		ru: {
			title: 'Модель PESO',
			description: 'Платные, заработанные, социальные и собственные медиа.',
			empty: 'Пока пусто',
			paid: 'Платные',
			paidHint: 'Реклама, спонсорство, платные размещения',
			earned: 'Заработанные',
			earnedHint: 'Пресса, отзывы, сарафанное радио',
			shared: 'Социальные',
			sharedHint: 'Соцсети и сообщества',
			owned: 'Собственные',
			ownedHint: 'Сайт, блог, рассылка'
		}
	}
} as const satisfies MessageCatalog;
