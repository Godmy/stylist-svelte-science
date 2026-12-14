import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of StpSegmentation: heading, zones with their guiding hints and labels. */
export const MARKETING_STP_SEGMENTATION_MESSAGE = {
	id: 'marketing/component/organism/stp-segmentation',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		segmentation: 'title',
		segmentationHint: 'hint',
		targeting: 'title',
		targetingHint: 'hint',
		positioning: 'title',
		positioningHint: 'hint'
	},
	text: {
		en: {
			title: 'STP: segmentation, targeting, positioning',
			description: 'From the whole market to a chosen segment and a clear position.',
			empty: 'Nothing yet',
			segmentation: 'Segmentation',
			segmentationHint: 'Split the market by needs and traits',
			targeting: 'Targeting',
			targetingHint: 'Choose the segments to serve',
			positioning: 'Positioning',
			positioningHint: 'Own a distinct place in their mind'
		},
		ru: {
			title: 'STP: сегментация, таргетинг, позиционирование',
			description: 'От всего рынка к выбранному сегменту и ясной позиции.',
			empty: 'Пока пусто',
			segmentation: 'Сегментация',
			segmentationHint: 'Разделить рынок по потребностям и признакам',
			targeting: 'Таргетинг',
			targetingHint: 'Выбрать сегменты, которые будем обслуживать',
			positioning: 'Позиционирование',
			positioningHint: 'Занять отличимое место в восприятии'
		}
	}
} as const satisfies MessageCatalog;
