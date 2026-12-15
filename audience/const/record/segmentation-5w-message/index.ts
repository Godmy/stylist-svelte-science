import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Segmentation5w: 5W segmentation (Sherrington). */
export const AUDIENCE_SEGMENTATION_5W_MESSAGE = {
	id: 'audience/component/organism/segmentation-5w',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		what: 'title',
		whatHint: 'hint',
		who: 'title',
		whoHint: 'hint',
		why: 'title',
		whyHint: 'hint',
		when: 'title',
		whenHint: 'hint',
		where: 'title',
		whereHint: 'hint',
		center: 'title'
	},
	text: {
		en: {
			title: '5W segmentation (Sherrington)',
			description: 'A segment described by five questions: what, who, why, when and where.',
			empty: 'Nothing yet',
			what: 'What',
			whatHint: 'Which product or kind of product they buy',
			who: 'Who',
			whoHint: 'Who buys and who decides',
			why: 'Why',
			whyHint: 'Motive: need, task, emotion',
			when: 'When',
			whenHint: 'Moment, season, occasion of purchase',
			where: 'Where',
			whereHint: 'Channel and place of purchase',
			center: 'Segment'
		},
		ru: {
			title: 'Сегментация 5W (Шеррингтон)',
			description: 'Сегмент, описанный пятью вопросами: что, кто, почему, когда и где.',
			empty: 'Пока пусто',
			what: 'Что',
			whatHint: 'Какой продукт или вид продукта покупают',
			who: 'Кто',
			whoHint: 'Кто покупает и кто принимает решение',
			why: 'Почему',
			whyHint: 'Мотив: потребность, задача, эмоция',
			when: 'Когда',
			whenHint: 'Момент, сезон, повод покупки',
			where: 'Где',
			whereHint: 'Канал и место покупки',
			center: 'Сегмент'
		}
	}
} as const satisfies MessageCatalog;
