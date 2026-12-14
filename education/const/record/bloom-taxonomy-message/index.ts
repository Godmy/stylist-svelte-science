import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of BloomTaxonomy: Bloom’s taxonomy. */
export const EDUCATION_BLOOM_TAXONOMY_MESSAGE = {
	id: 'education/component/organism/bloom-taxonomy',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		create: 'title',
		createHint: 'hint',
		evaluate: 'title',
		evaluateHint: 'hint',
		analyze: 'title',
		analyzeHint: 'hint',
		apply: 'title',
		applyHint: 'hint',
		understand: 'title',
		understandHint: 'hint',
		remember: 'title',
		rememberHint: 'hint'
	},
	text: {
		en: {
			title: 'Bloom’s taxonomy',
			description: 'Learning objectives from remembering at the base to creating at the top.',
			empty: 'Nothing yet',
			create: 'Create',
			createHint: 'Design, build, compose',
			evaluate: 'Evaluate',
			evaluateHint: 'Judge, defend, critique',
			analyze: 'Analyze',
			analyzeHint: 'Compare, organise, deconstruct',
			apply: 'Apply',
			applyHint: 'Use, execute, solve',
			understand: 'Understand',
			understandHint: 'Explain, summarise, classify',
			remember: 'Remember',
			rememberHint: 'Recall, list, define'
		},
		ru: {
			title: 'Таксономия Блума',
			description: 'Учебные цели от запоминания в основании до создания на вершине.',
			empty: 'Пока пусто',
			create: 'Создание',
			createHint: 'Спроектировать, построить, сочинить',
			evaluate: 'Оценка',
			evaluateHint: 'Оценить, обосновать, критиковать',
			analyze: 'Анализ',
			analyzeHint: 'Сравнить, упорядочить, разобрать',
			apply: 'Применение',
			applyHint: 'Использовать, выполнить, решить',
			understand: 'Понимание',
			understandHint: 'Объяснить, обобщить, классифицировать',
			remember: 'Запоминание',
			rememberHint: 'Вспомнить, перечислить, определить'
		}
	}
} as const satisfies MessageCatalog;
