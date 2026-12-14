import type { RecipePeriodicElementPropertyGrid } from '$stylist/chemistry/interface/recipe/periodic-element-property-grid';

/** Reactive behavior of periodic-element-property-grid; props are read lazily when needed. */
export function createPeriodicElementPropertyGridComponentState(
	getProps: () => RecipePeriodicElementPropertyGrid
) {
	const props = $derived(getProps());
	const restProps = $derived.by(() => {
		const { properties: _properties, class: _class, ...rest } = props;
		return rest;
	});
	return {
		get restProps(): typeof restProps {
			return restProps;
		}
	};
}
export default createPeriodicElementPropertyGridComponentState;
