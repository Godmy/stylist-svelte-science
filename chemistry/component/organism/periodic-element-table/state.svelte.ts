import { untrack } from 'svelte';
import type { RecipePeriodicElementTable } from '$stylist/chemistry/interface/recipe/periodic-element-table';
import { PERIODIC_ELEMENTS } from '$stylist/chemistry/const/array/periodic-elements';

import { CHEMISTRY_PERIODIC_ELEMENT_TABLE_MESSAGE } from '$stylist/chemistry/const/record/periodic-element-table-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';
/** Reactive behavior of periodic-element-table; props are read lazily when needed. */
export function createPeriodicElementTableComponentState(
	getProps: () => RecipePeriodicElementTable
) {
	const props = $derived(getProps());
	const t = useMessage(CHEMISTRY_PERIODIC_ELEMENT_TABLE_MESSAGE);
	const elements = $derived(props.elements ?? PERIODIC_ELEMENTS);
	const className = $derived(props.class ?? '');
	let internalSelectedSymbol = $state(untrack(() => props.selectedSymbol ?? 'H'));
	let selectedCategory = $state('');
	const selectedSymbol = $derived(props.selectedSymbol ?? internalSelectedSymbol);
	const selectedElement = $derived(
		elements.find((element) => element.symbol === selectedSymbol) ?? elements[0]
	);
	const categories = $derived([...new Set(elements.map((element) => element.category))]);
	function selectElement(element: (typeof elements)[number]) {
		internalSelectedSymbol = element.symbol;
		props.onElementSelect?.(element);
	}
	function selectCategory(category: string) {
		selectedCategory = selectedCategory === category ? '' : category;
	}
	const restProps = $derived.by(() => {
		const {
			elements: _elements,
			selectedSymbol: _selectedSymbol,
			onElementSelect: _onElementSelect,
			class: _class,
			...rest
		} = props;
		return rest;
	});
	return {
		get t(): typeof t {
			return t;
		},
		get elements(): typeof elements {
			return elements;
		},
		get className(): typeof className {
			return className;
		},
		get selectedCategory(): typeof selectedCategory {
			return selectedCategory;
		},
		set selectedCategory(__nextValue: typeof selectedCategory) {
			selectedCategory = __nextValue;
		},
		get selectedSymbol(): typeof selectedSymbol {
			return selectedSymbol;
		},
		get selectedElement(): typeof selectedElement {
			return selectedElement;
		},
		get categories(): typeof categories {
			return categories;
		},
		get selectElement(): typeof selectElement {
			return selectElement;
		},
		get selectCategory(): typeof selectCategory {
			return selectCategory;
		},
		get restProps(): typeof restProps {
			return restProps;
		}
	};
}
export default createPeriodicElementTableComponentState;
