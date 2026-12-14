import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ProductLaunchFormula: Product launch formula. */
export const SALES_FUNNELS_PRODUCT_LAUNCH_FORMULA_MESSAGE = {
	id: 'sales-funnels/component/organism/product-launch-formula',
	role: {
		title: 'title',
		description: 'content',
		empty: 'empty',
		prePrelaunch: 'title',
		prePrelaunchHint: 'hint',
		opportunity: 'title',
		opportunityHint: 'hint',
		transformation: 'title',
		transformationHint: 'hint',
		ownership: 'title',
		ownershipHint: 'hint',
		openCart: 'title',
		openCartHint: 'hint',
		closeCart: 'title',
		closeCartHint: 'hint'
	},
	text: {
		en: {
			title: 'Product launch formula',
			description: 'Pre-prelaunch, three prelaunch contents, open and close cart.',
			empty: 'Nothing yet',
			prePrelaunch: 'Pre-prelaunch',
			prePrelaunchHint: 'Ask the audience what they want',
			opportunity: 'Prelaunch 1: opportunity',
			opportunityHint: 'Show what is possible',
			transformation: 'Prelaunch 2: transformation',
			transformationHint: 'Teach and show results',
			ownership: 'Prelaunch 3: ownership',
			ownershipHint: 'Let them picture owning it',
			openCart: 'Open cart',
			openCartHint: 'Sales are open',
			closeCart: 'Close cart',
			closeCartHint: 'Deadline and last call'
		},
		ru: {
			title: 'Формула запуска продукта',
			description: 'Пред-предзапуск, три предзапусковых материала, открытие и закрытие продаж.',
			empty: 'Пока пусто',
			prePrelaunch: 'Пред-предзапуск',
			prePrelaunchHint: 'Спросить аудиторию, чего она хочет',
			opportunity: 'Предзапуск 1: возможность',
			opportunityHint: 'Показать, что возможно',
			transformation: 'Предзапуск 2: трансформация',
			transformationHint: 'Научить и показать результат',
			ownership: 'Предзапуск 3: владение',
			ownershipHint: 'Дать представить, что это уже их',
			openCart: 'Открытие продаж',
			openCartHint: 'Продажи открыты',
			closeCart: 'Закрытие продаж',
			closeCartHint: 'Дедлайн и последний призыв'
		}
	}
} as const satisfies MessageCatalog;
