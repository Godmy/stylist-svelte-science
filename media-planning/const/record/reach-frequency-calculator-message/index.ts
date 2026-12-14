import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ReachFrequencyCalculator: Reach and frequency. */
export const MEDIA_PLANNING_REACH_FREQUENCY_CALCULATOR_MESSAGE = {
	id: 'media-planning/component/organism/reach-frequency-calculator',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		population: 'label',
		reached: 'label',
		impressions: 'label',
		reach: 'label',
		frequency: 'label',
		grp: 'label'
	},
	text: {
		en: {
			title: 'Reach and frequency',
			description: 'Reach, average frequency and GRP from contacts.',
			empty: 'Nothing yet',
			population: 'Target population',
			reached: 'People reached',
			impressions: 'Impressions',
			reach: 'Reach',
			frequency: 'Average frequency',
			grp: 'GRP'
		},
		ru: {
			title: 'Охват и частота',
			description: 'Охват, средняя частота и GRP по контактам.',
			empty: 'Пока пусто',
			population: 'Размер целевой аудитории',
			reached: 'Охвачено людей',
			impressions: 'Показы (контакты)',
			reach: 'Охват',
			frequency: 'Средняя частота',
			grp: 'GRP'
		}
	}
} as const satisfies MessageCatalog;
