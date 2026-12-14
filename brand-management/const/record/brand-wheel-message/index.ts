import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of BrandWheel: Brand wheel. */
export const BRAND_MANAGEMENT_BRAND_WHEEL_MESSAGE = {
	id: 'brand-management/component/organism/brand-wheel',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		attributes: 'title',
		attributesHint: 'hint',
		benefits: 'title',
		benefitsHint: 'hint',
		values: 'title',
		valuesHint: 'hint',
		personality: 'title',
		personalityHint: 'hint',
		center: 'title'
	},
	text: {
		en: {
			title: 'Brand wheel',
			description: 'From tangible attributes to the brand essence.',
			empty: 'Nothing yet',
			attributes: 'Attributes',
			attributesHint: 'What is it? Facts and features',
			benefits: 'Benefits',
			benefitsHint: 'What does it do for me?',
			values: 'Values',
			valuesHint: 'How does it make me feel?',
			personality: 'Personality',
			personalityHint: 'If the brand were a person…',
			center: 'Brand essence'
		},
		ru: {
			title: 'Колесо бренда',
			description: 'От осязаемых атрибутов к сути бренда.',
			empty: 'Пока пусто',
			attributes: 'Атрибуты',
			attributesHint: 'Что это? Факты и свойства',
			benefits: 'Выгоды',
			benefitsHint: 'Что он даёт мне?',
			values: 'Ценности',
			valuesHint: 'Что я при этом чувствую?',
			personality: 'Индивидуальность',
			personalityHint: 'Если бы бренд был человеком…',
			center: 'Суть бренда'
		}
	}
} as const satisfies MessageCatalog;
