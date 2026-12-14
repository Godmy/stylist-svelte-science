import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Labels of PeriodicElementDetailCard and the fallbacks for elements without curated data. */
export const CHEMISTRY_PERIODIC_ELEMENT_DETAIL_CARD_MESSAGE = {
	id: 'chemistry/component/organism/periodic-element-detail-card',
	role: {
		eyebrow: 'value',
		uses: 'title',
		atomicNumber: 'label',
		atomicMass: 'label',
		category: 'label',
		state: 'label',
		group: 'label',
		period: 'label',
		configuration: 'label',
		electronegativity: 'label',
		density: 'label',
		melting: 'label',
		boiling: 'label',
		discovery: 'label',
		gas: 'value',
		liquid: 'value',
		solid: 'value',
		unknown: 'value',
		notSpecified: 'value',
		fallbackDescription: 'hint',
		fallbackUse1: 'value',
		fallbackUse2: 'value',
		fallbackSignature: 'content',
		fallbackAbsorption: 'content',
		fallbackActivation: 'content',
		fallbackPhotoresponse: 'content',
		fallbackLines: 'value',
		fallbackApplication1: 'value',
		fallbackApplication2: 'value',
		fallbackApplication3: 'value'
	},
	text: {
		en: {
			eyebrow: 'chemical element',
			uses: 'Common uses',
			atomicNumber: 'Atomic number',
			atomicMass: 'Atomic mass',
			category: 'Category',
			state: 'State',
			group: 'Group',
			period: 'Period',
			configuration: 'Electron configuration',
			electronegativity: 'Electronegativity',
			density: 'Density',
			melting: 'Melting point',
			boiling: 'Boiling point',
			discovery: 'Discovery',
			gas: 'gas',
			liquid: 'liquid',
			solid: 'solid',
			unknown: 'unknown',
			notSpecified: 'Not specified',
			fallbackDescription: '{name} is a {category} in period {period} and group {group}.',
			fallbackUse1: 'Reference data',
			fallbackUse2: 'Chemical classification',
			fallbackSignature:
				'{name} has element-specific electronic transitions that can appear as absorption or emission lines under suitable conditions.',
			fallbackAbsorption:
				'Absorption occurs when photon energy matches an available electronic transition.',
			fallbackActivation:
				'Activation can be produced by heat, electrical discharge, plasma, laser excitation, or chemical environment.',
			fallbackPhotoresponse:
				'The observed response depends on atomic state, ionization, pressure, temperature, and surrounding compounds.',
			fallbackLines: 'No curated lines',
			fallbackApplication1: 'Spectroscopy',
			fallbackApplication2: 'Material identification',
			fallbackApplication3: 'Reference classification'
		},
		ru: {
			eyebrow: 'химический элемент',
			uses: 'Основные применения',
			atomicNumber: 'Атомный номер',
			atomicMass: 'Атомная масса',
			category: 'Категория',
			state: 'Состояние',
			group: 'Группа',
			period: 'Период',
			configuration: 'Электронная конфигурация',
			electronegativity: 'Электроотрицательность',
			density: 'Плотность',
			melting: 'Температура плавления',
			boiling: 'Температура кипения',
			discovery: 'Открытие',
			gas: 'газ',
			liquid: 'жидкость',
			solid: 'твёрдое тело',
			unknown: 'неизвестно',
			notSpecified: 'Не указано',
			fallbackDescription: '{name} — {category}, период {period}, группа {group}.',
			fallbackUse1: 'Справочные данные',
			fallbackUse2: 'Химическая классификация',
			fallbackSignature:
				'У элемента {name} есть характерные электронные переходы, которые при подходящих условиях дают линии поглощения или излучения.',
			fallbackAbsorption:
				'Поглощение происходит, когда энергия фотона совпадает с доступным электронным переходом.',
			fallbackActivation:
				'Возбуждение вызывают нагрев, электрический разряд, плазма, лазер или химическое окружение.',
			fallbackPhotoresponse:
				'Отклик зависит от состояния атома, ионизации, давления, температуры и окружающих соединений.',
			fallbackLines: 'Нет подобранных линий',
			fallbackApplication1: 'Спектроскопия',
			fallbackApplication2: 'Идентификация материалов',
			fallbackApplication3: 'Справочная классификация'
		}
	}
} as const satisfies MessageCatalog;
