import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of KapfererIdentityPrism: Kapferer brand identity prism. */
export const BRAND_MANAGEMENT_KAPFERER_IDENTITY_PRISM_MESSAGE = {
	id: 'brand-management/component/organism/kapferer-identity-prism',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		physique: 'title',
		physiqueHint: 'hint',
		personality: 'title',
		personalityHint: 'hint',
		culture: 'title',
		cultureHint: 'hint',
		selfImage: 'title',
		selfImageHint: 'hint',
		reflection: 'title',
		reflectionHint: 'hint',
		relationship: 'title',
		relationshipHint: 'hint',
		center: 'title'
	},
	text: {
		en: {
			title: 'Kapferer brand identity prism',
			description: 'Six facets between the sender and the receiver of the brand.',
			empty: 'Nothing yet',
			physique: 'Physique',
			physiqueHint: 'Visual and tangible features',
			personality: 'Personality',
			personalityHint: 'Character, as if it were a person',
			culture: 'Culture',
			cultureHint: 'Values and origins',
			selfImage: 'Self-image',
			selfImageHint: 'How customers see themselves',
			reflection: 'Reflection',
			reflectionHint: 'The stereotypical user',
			relationship: 'Relationship',
			relationshipHint: 'How the brand treats customers',
			center: 'Brand'
		},
		ru: {
			title: 'Призма идентичности бренда Капферера',
			description: 'Шесть граней между отправителем и получателем бренда.',
			empty: 'Пока пусто',
			physique: 'Физические качества',
			physiqueHint: 'Внешний вид и осязаемые черты',
			personality: 'Личность',
			personalityHint: 'Характер, будто бренд — человек',
			culture: 'Культура',
			cultureHint: 'Ценности и происхождение',
			selfImage: 'Самоимидж',
			selfImageHint: 'Каким видит себя покупатель',
			reflection: 'Отражение',
			reflectionHint: 'Стереотипный потребитель',
			relationship: 'Отношения',
			relationshipHint: 'Как бренд взаимодействует с клиентами',
			center: 'Бренд'
		}
	}
} as const satisfies MessageCatalog;
