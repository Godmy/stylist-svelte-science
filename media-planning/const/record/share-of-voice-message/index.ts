import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ShareOfVoice: Share of voice. */
export const MEDIA_PLANNING_SHARE_OF_VOICE_MESSAGE = {
	id: 'media-planning/component/organism/share-of-voice',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		brandSpend: 'label',
		marketSpend: 'label',
		marketShare: 'label',
		sov: 'label',
		esov: 'label'
	},
	text: {
		en: {
			title: 'Share of voice',
			description: 'Share of voice against share of market: excess SOV predicts growth.',
			empty: 'Nothing yet',
			brandSpend: 'Brand media spend',
			marketSpend: 'Category media spend',
			marketShare: 'Market share, %',
			sov: 'Share of voice',
			esov: 'Excess SOV, p.p.'
		},
		ru: {
			title: 'Доля голоса',
			description: 'Доля голоса против доли рынка: избыточная доля голоса предсказывает рост.',
			empty: 'Пока пусто',
			brandSpend: 'Медиазатраты бренда',
			marketSpend: 'Медиазатраты категории',
			marketShare: 'Доля рынка, %',
			sov: 'Доля голоса',
			esov: 'Избыточная доля голоса, п. п.'
		}
	}
} as const satisfies MessageCatalog;
