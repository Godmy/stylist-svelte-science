import type { RecipePeriodicElementType } from '$stylist/chemistry/interface/recipe/periodic-element-type';
import { CHEMISTRY_PERIODIC_ELEMENT_TYPE_MESSAGE } from '$stylist/chemistry/const/record/periodic-element-type-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';
/** Reactive behavior of periodic-element-type; props are read lazily when needed. */
export function createPeriodicElementTypeComponentState(getProps: () => RecipePeriodicElementType) {
	const props = $derived(getProps());
	const tc = useMessage(CHEMISTRY_PERIODIC_ELEMENT_TYPE_MESSAGE);
	const categoryLabel = (category: string) =>
		category in CHEMISTRY_PERIODIC_ELEMENT_TYPE_MESSAGE.text.en
			? tc(category as keyof typeof CHEMISTRY_PERIODIC_ELEMENT_TYPE_MESSAGE.text.en)
			: category;
	const restProps = $derived.by(() => {
		const {
			category: _category,
			selected: _selected,
			accent: _accent,
			onSelect: _onSelect,
			class: _class,
			...rest
		} = props;
		return rest;
	});
	return {
		get categoryLabel(): typeof categoryLabel {
			return categoryLabel;
		},
		get restProps(): typeof restProps {
			return restProps;
		}
	};
}
export default createPeriodicElementTypeComponentState;
