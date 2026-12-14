import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Element category names, keyed by the category value of PERIODIC_ELEMENTS; shared by the chemistry components. */
export const CHEMISTRY_PERIODIC_ELEMENT_TYPE_MESSAGE = {
	id: 'chemistry/component/atom/periodic-element-type',
	role: {
		Actinide: 'value',
		'Alkali metal': 'value',
		'Alkaline earth metal': 'value',
		Halogen: 'value',
		Lanthanide: 'value',
		Metalloid: 'value',
		'Noble gas': 'value',
		Nonmetal: 'value',
		'Post-transition metal': 'value',
		'Transition metal': 'value'
	},
	text: {
		en: {
			Actinide: 'Actinide',
			'Alkali metal': 'Alkali metal',
			'Alkaline earth metal': 'Alkaline earth metal',
			Halogen: 'Halogen',
			Lanthanide: 'Lanthanide',
			Metalloid: 'Metalloid',
			'Noble gas': 'Noble gas',
			Nonmetal: 'Nonmetal',
			'Post-transition metal': 'Post-transition metal',
			'Transition metal': 'Transition metal'
		},
		ru: {
			Actinide: 'Актиноид',
			'Alkali metal': 'Щелочной металл',
			'Alkaline earth metal': 'Щёлочноземельный металл',
			Halogen: 'Галоген',
			Lanthanide: 'Лантаноид',
			Metalloid: 'Металлоид',
			'Noble gas': 'Благородный газ',
			Nonmetal: 'Неметалл',
			'Post-transition metal': 'Постпереходный металл',
			'Transition metal': 'Переходный металл'
		}
	}
} as const satisfies MessageCatalog;
