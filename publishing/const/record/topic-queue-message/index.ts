import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of TopicQueue: Topic queue, with the priority, topic vocabulary. */
export const PUBLISHING_TOPIC_QUEUE_MESSAGE = {
	id: 'publishing/component/organism/topic-queue',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		added: 'status',
		priority: 'label',
		priorityHigh: 'value',
		priorityMedium: 'value',
		priorityLow: 'value',
		topicFood: 'value',
		topicTravel: 'value',
		topicHealth: 'value',
		topicHome: 'value',
		topicStyle: 'value',
		topicCulture: 'value',
		topicTechnology: 'value',
		topicBusiness: 'value',
		topicEducation: 'value',
		topicFamily: 'value',
		topicSport: 'value',
		topicEcology: 'value'
	},
	text: {
		en: {
			title: 'Topic queue',
			description: 'New ideas wait here until the content plan takes them.',
			empty: 'The queue is empty',
			added: 'Added {date}',
			priority: 'Priority',
			priorityHigh: 'High',
			priorityMedium: 'Medium',
			priorityLow: 'Low',
			topicFood: 'Food',
			topicTravel: 'Travel',
			topicHealth: 'Health',
			topicHome: 'Home',
			topicStyle: 'Style',
			topicCulture: 'Culture',
			topicTechnology: 'Technology',
			topicBusiness: 'Business',
			topicEducation: 'Education',
			topicFamily: 'Family',
			topicSport: 'Sport',
			topicEcology: 'Ecology'
		},
		ru: {
			title: 'Очередь тем',
			description: 'Новые идеи ждут здесь, пока их не возьмёт контент-план.',
			empty: 'Очередь пуста',
			added: 'Добавлено {date}',
			priority: 'Приоритет',
			priorityHigh: 'Высокий',
			priorityMedium: 'Средний',
			priorityLow: 'Низкий',
			topicFood: 'Еда',
			topicTravel: 'Путешествия',
			topicHealth: 'Здоровье',
			topicHome: 'Дом',
			topicStyle: 'Стиль',
			topicCulture: 'Культура',
			topicTechnology: 'Технологии',
			topicBusiness: 'Бизнес',
			topicEducation: 'Образование',
			topicFamily: 'Семья',
			topicSport: 'Спорт',
			topicEcology: 'Экология'
		}
	}
} as const satisfies MessageCatalog;
