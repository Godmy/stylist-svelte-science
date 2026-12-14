import type { RecipeChemicalProperty } from '$stylist/chemistry/interface/recipe/chemical-property';
/** Reactive behavior of chemical-property; props are read lazily when needed. */
export function createChemicalPropertyComponentState(getProps: () => RecipeChemicalProperty) {
	const props = $derived(getProps());
	const restProps = $derived.by(() => {
		const { chemicalProperty: _chemicalProperty, class: _class, ...rest } = props;
		return rest;
	});
	return {
		get restProps(): typeof restProps {
			return restProps;
		}
	};
}
export default createChemicalPropertyComponentState;
