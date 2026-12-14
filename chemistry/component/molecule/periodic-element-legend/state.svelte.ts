import type { RecipePeriodicElementLegend } from '$stylist/chemistry/interface/recipe/periodic-element-legend';

import { CHEMISTRY_PERIODIC_ELEMENT_LEGEND_MESSAGE } from '$stylist/chemistry/const/record/periodic-element-legend-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';
/** Reactive behavior of periodic-element-legend; props are read lazily when needed. */
export function createPeriodicElementLegendComponentState(
	getProps: () => RecipePeriodicElementLegend
) {
	const props = $derived(getProps());
	const t = useMessage(CHEMISTRY_PERIODIC_ELEMENT_LEGEND_MESSAGE);
	const restProps = $derived.by(() => {
		const {
			categories: _categories,
			selectedCategory: _selectedCategory,
			onCategorySelect: _onCategorySelect,
			class: _class,
			...rest
		} = props;
		return rest;
	});
	return {
		get t(): typeof t {
			return t;
		},
		get restProps(): typeof restProps {
			return restProps;
		}
	};
}
export default createPeriodicElementLegendComponentState;
