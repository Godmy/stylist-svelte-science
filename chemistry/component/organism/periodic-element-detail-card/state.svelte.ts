import type { RecipePeriodicElementDetailCard } from '$stylist/chemistry/interface/recipe/periodic-element-detail-card';
import { PERIODIC_ELEMENTS } from '$stylist/chemistry/const/array/periodic-elements';
import { PERIODIC_ELEMENT_DETAIL } from '$stylist/chemistry/const/record/periodic-element-detail';
import { PERIODIC_ELEMENT_CATEGORY_ACCENT } from '$stylist/chemistry/const/record/periodic-element-category-accent';
import { PERIODIC_ELEMENT_LIGHT_INTERACTION } from '$stylist/chemistry/const/record/periodic-element-light-interaction';

import { CHEMISTRY_PERIODIC_ELEMENT_DETAIL_CARD_MESSAGE } from '$stylist/chemistry/const/record/periodic-element-detail-card-message';
import { CHEMISTRY_PERIODIC_ELEMENT_TYPE_MESSAGE } from '$stylist/chemistry/const/record/periodic-element-type-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';
import { useLocale } from '$stylist/localization/function/hook/use-locale';
import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';
import type { LocalizedText } from '$stylist/localization/type/object/localized-text';
/** Reactive behavior of periodic-element-detail-card; props are read lazily when needed. */
export function createPeriodicElementDetailCardComponentState(
	getProps: () => RecipePeriodicElementDetailCard
) {
	const props = $derived(getProps());
	const t = useMessage(CHEMISTRY_PERIODIC_ELEMENT_DETAIL_CARD_MESSAGE);
	const tc = useMessage(CHEMISTRY_PERIODIC_ELEMENT_TYPE_MESSAGE);
	const categoryLabel = (category: string) =>
		category in CHEMISTRY_PERIODIC_ELEMENT_TYPE_MESSAGE.text.en
			? tc(category as keyof typeof CHEMISTRY_PERIODIC_ELEMENT_TYPE_MESSAGE.text.en)
			: category;
	const locale = useLocale();
	const text = (value: LocalizedText | string) =>
		pickLocalized(value, locale.locale, locale.fallback);
	const element = $derived(props.element ?? PERIODIC_ELEMENTS[0]);
	const detail = $derived(
		PERIODIC_ELEMENT_DETAIL[element.symbol] ?? {
			description: t('fallbackDescription', {
				name: element.name,
				category: categoryLabel(element.category).toLocaleLowerCase(locale.locale),
				period: element.period,
				group: element.group
			}),
			electronConfiguration: t('notSpecified'),
			discovery: t('notSpecified'),
			uses: [t('fallbackUse1'), t('fallbackUse2')]
		}
	);
	const accent = $derived(PERIODIC_ELEMENT_CATEGORY_ACCENT[element.category] ?? '#777');
	const lightInteraction = $derived(
		PERIODIC_ELEMENT_LIGHT_INTERACTION[element.symbol] ?? {
			spectralSignature: t('fallbackSignature', { name: element.name }),
			absorptionBehavior: t('fallbackAbsorption'),
			activationBehavior: t('fallbackActivation'),
			photoresponse: t('fallbackPhotoresponse'),
			diagnosticLines: [t('fallbackLines')],
			applications: [
				t('fallbackApplication1'),
				t('fallbackApplication2'),
				t('fallbackApplication3')
			]
		}
	);
	const properties = $derived([
		{ label: t('atomicNumber'), value: element.atomicNumber },
		{ label: t('atomicMass'), value: element.atomicMass },
		{ label: t('category'), value: categoryLabel(element.category) },
		{ label: t('state'), value: t(element.state) },
		{ label: t('group'), value: element.group },
		{ label: t('period'), value: element.period },
		{ label: t('configuration'), value: detail.electronConfiguration },
		{ label: t('electronegativity'), value: detail.electronegativity },
		{ label: t('density'), value: detail.density },
		{ label: t('melting'), value: detail.meltingPoint },
		{ label: t('boiling'), value: detail.boilingPoint },
		{ label: t('discovery'), value: text(detail.discovery) }
	]);
	const restProps = $derived.by(() => {
		const { element: _element, class: _class, ...rest } = props;
		return rest;
	});
	return {
		get t(): typeof t {
			return t;
		},
		get text(): typeof text {
			return text;
		},
		get element(): typeof element {
			return element;
		},
		get detail(): typeof detail {
			return detail;
		},
		get accent(): typeof accent {
			return accent;
		},
		get lightInteraction(): typeof lightInteraction {
			return lightInteraction;
		},
		get properties(): typeof properties {
			return properties;
		},
		get restProps(): typeof restProps {
			return restProps;
		}
	};
}
export default createPeriodicElementDetailCardComponentState;
