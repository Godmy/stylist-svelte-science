import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PainGainMap: Pain and gain map by segment. */
export const AUDIENCE_PAIN_GAIN_MAP_MESSAGE = {
	id: 'audience/component/organism/pain-gain-map',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		jobsField: 'label',
		painsField: 'label',
		gainsField: 'label',
		objectionsField: 'label',
		triggersField: 'label'
	},
	text: {
		en: {
			title: 'Pain and gain map by segment',
			description:
				'For each segment: jobs, pains, gains, objections and buying triggers side by side.',
			empty: 'Nothing yet',
			jobsField: 'Jobs',
			painsField: 'Pains',
			gainsField: 'Gains',
			objectionsField: 'Objections',
			triggersField: 'Triggers'
		},
		ru: {
			title: 'Карта болей и выгод по сегментам',
			description:
				'Для каждого сегмента рядом: задачи, боли, выгоды, возражения и триггеры покупки.',
			empty: 'Пока пусто',
			jobsField: 'Задачи',
			painsField: 'Боли',
			gainsField: 'Выгоды',
			objectionsField: 'Возражения',
			triggersField: 'Триггеры'
		}
	}
} as const satisfies MessageCatalog;
