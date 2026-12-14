import type { RecipePeriodicElementAbsorptionSpectrum } from '$stylist/chemistry/interface/recipe/periodic-element-absorption-spectrum';
import { ELEMENT_ABSORPTION_SPECTRAL_LINES } from '$stylist/chemistry/const/record/element-absorption-spectral-lines';
import { PERIODIC_ELEMENTS } from '$stylist/chemistry/const/array/periodic-elements';

import { CHEMISTRY_PERIODIC_ELEMENT_ABSORPTION_SPECTRUM_MESSAGE } from '$stylist/chemistry/const/record/periodic-element-absorption-spectrum-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';
/** Reactive behavior of periodic-element-absorption-spectrum; props are read lazily when needed. */
export function createPeriodicElementAbsorptionSpectrumComponentState(
	getProps: () => RecipePeriodicElementAbsorptionSpectrum
) {
	const props = $derived(getProps());
	const t = useMessage(CHEMISTRY_PERIODIC_ELEMENT_ABSORPTION_SPECTRUM_MESSAGE);
	const element = $derived(props.element ?? PERIODIC_ELEMENTS[0]);
	const minWavelength = $derived(props.minWavelength ?? 380);
	const maxWavelength = $derived(props.maxWavelength ?? 700);
	const fallbackLines = $derived([
		{
			wavelength: 390 + ((element.atomicNumber * 37) % 280),
			intensity: 0.48,
			label: `${element.symbol} model`
		},
		{
			wavelength: 410 + ((element.atomicNumber * 53) % 250),
			intensity: 0.68,
			label: `${element.symbol} model`
		},
		{
			wavelength: 430 + ((element.atomicNumber * 71) % 230),
			intensity: 0.86,
			label: `${element.symbol} model`
		}
	]);
	const lines = $derived(
		ELEMENT_ABSORPTION_SPECTRAL_LINES[
			element.symbol as keyof typeof ELEMENT_ABSORPTION_SPECTRAL_LINES
		] ?? fallbackLines
	);
	const restProps = $derived.by(() => {
		const {
			element: _element,
			minWavelength: _minWavelength,
			maxWavelength: _maxWavelength,
			class: _class,
			...rest
		} = props;
		return rest;
	});
	return {
		get t(): typeof t {
			return t;
		},
		get element(): typeof element {
			return element;
		},
		get minWavelength(): typeof minWavelength {
			return minWavelength;
		},
		get maxWavelength(): typeof maxWavelength {
			return maxWavelength;
		},
		get lines(): typeof lines {
			return lines;
		},
		get restProps(): typeof restProps {
			return restProps;
		}
	};
}
export default createPeriodicElementAbsorptionSpectrumComponentState;
