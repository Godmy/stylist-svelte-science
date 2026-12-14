import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of KellerBrandPyramid: Keller brand equity pyramid. */
export const BRAND_MANAGEMENT_KELLER_BRAND_PYRAMID_MESSAGE = {
	id: 'brand-management/component/organism/keller-brand-pyramid',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		resonance: 'title',
		resonanceHint: 'hint',
		response: 'title',
		responseHint: 'hint',
		meaning: 'title',
		meaningHint: 'hint',
		salience: 'title',
		salienceHint: 'hint'
	},
	text: {
		en: {
			title: 'Keller brand equity pyramid',
			description: 'From awareness at the base to resonance at the top.',
			empty: 'Nothing yet',
			resonance: 'Resonance',
			resonanceHint: 'Loyalty, attachment, community, engagement',
			response: 'Judgements · Feelings',
			responseHint: 'Quality, credibility, warmth, excitement',
			meaning: 'Performance · Imagery',
			meaningHint: 'What it does and what it stands for',
			salience: 'Salience',
			salienceHint: 'Who are you? Category and awareness'
		},
		ru: {
			title: 'Пирамида капитала бренда Келлера',
			description: 'От узнаваемости в основании к резонансу на вершине.',
			empty: 'Пока пусто',
			resonance: 'Резонанс',
			resonanceHint: 'Лояльность, привязанность, сообщество, вовлечённость',
			response: 'Суждения · Чувства',
			responseHint: 'Качество, доверие, теплота, восторг',
			meaning: 'Характеристики · Образы',
			meaningHint: 'Что делает бренд и что он символизирует',
			salience: 'Узнаваемость',
			salienceHint: 'Кто вы? Категория и осведомлённость'
		}
	}
} as const satisfies MessageCatalog;
