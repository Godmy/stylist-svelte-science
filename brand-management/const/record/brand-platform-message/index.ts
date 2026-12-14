import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of BrandPlatform: Brand platform. */
export const BRAND_MANAGEMENT_BRAND_PLATFORM_MESSAGE = {
	id: 'brand-management/component/organism/brand-platform',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		mission: 'title',
		missionHint: 'hint',
		vision: 'title',
		visionHint: 'hint',
		values: 'title',
		valuesHint: 'hint',
		positioning: 'title',
		positioningHint: 'hint',
		promise: 'title',
		promiseHint: 'hint',
		personality: 'title',
		personalityHint: 'hint',
		essence: 'title',
		essenceHint: 'hint'
	},
	text: {
		en: {
			title: 'Brand platform',
			description: 'The core statements every brand decision follows.',
			empty: 'Nothing yet',
			mission: 'Mission',
			missionHint: 'Why the brand exists beyond profit',
			vision: 'Vision',
			visionHint: 'The future the brand works towards',
			values: 'Values',
			valuesHint: 'Principles behind every decision',
			positioning: 'Positioning',
			positioningHint: 'For whom, in which category, why different',
			promise: 'Promise',
			promiseHint: 'What customers can always count on',
			personality: 'Personality',
			personalityHint: 'Traits of the brand as a person',
			essence: 'Essence',
			essenceHint: 'The brand in two or three words'
		},
		ru: {
			title: 'Платформа бренда',
			description: 'Ключевые формулировки, которым следуют все решения о бренде.',
			empty: 'Пока пусто',
			mission: 'Миссия',
			missionHint: 'Зачем бренд существует, кроме прибыли',
			vision: 'Видение',
			visionHint: 'Будущее, к которому стремится бренд',
			values: 'Ценности',
			valuesHint: 'Принципы, стоящие за решениями',
			positioning: 'Позиционирование',
			positioningHint: 'Для кого, в какой категории, чем отличается',
			promise: 'Обещание',
			promiseHint: 'На что клиент всегда может рассчитывать',
			personality: 'Характер',
			personalityHint: 'Черты бренда как человека',
			essence: 'Суть',
			essenceHint: 'Бренд в двух-трёх словах'
		}
	}
} as const satisfies MessageCatalog;
