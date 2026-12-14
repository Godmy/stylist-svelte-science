import type { RecipePeriodicElement } from '$stylist/chemistry/interface/recipe/periodic-element';
import { PERIODIC_ELEMENT_CATEGORY_ACCENT } from '$stylist/chemistry/const/record/periodic-element-category-accent';
import { CHEMISTRY_PERIODIC_ELEMENT_MESSAGE } from '$stylist/chemistry/const/record/periodic-element-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';
/** Reactive behavior of periodic-element; props are read lazily when needed. */
export function createPeriodicElementComponentState(getProps: () => RecipePeriodicElement) {
	const props = $derived(getProps());
	const t = useMessage(CHEMISTRY_PERIODIC_ELEMENT_MESSAGE);
	const accent = $derived(PERIODIC_ELEMENT_CATEGORY_ACCENT[props.element.category] ?? '#777');
	const restProps = $derived.by(() => {
		const {
			element: _element,
			selected: _selected,
			highlighted: _highlighted,
			dimmed: _dimmed,
			onSelect: _onSelect,
			class: _class,
			...rest
		} = props;
		return rest;
	});
	return {
		get t(): typeof t {
			return t;
		},
		get accent(): typeof accent {
			return accent;
		},
		get restProps(): typeof restProps {
			return restProps;
		}
	};
}
export default createPeriodicElementComponentState;
