import type { RecipeAbsorptionSpectrumBand } from '$stylist/chemistry/interface/recipe/absorption-spectrum-band';

import { CHEMISTRY_ABSORPTION_SPECTRUM_BAND_MESSAGE } from '$stylist/chemistry/const/record/absorption-spectrum-band-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';
/** Reactive behavior of absorption-spectrum-band; props are read lazily when needed. */
export function createAbsorptionSpectrumBandComponentState(
	getProps: () => RecipeAbsorptionSpectrumBand
) {
	const props = $derived(getProps());
	const t = useMessage(CHEMISTRY_ABSORPTION_SPECTRUM_BAND_MESSAGE);
	const minWavelength = $derived(props.minWavelength ?? 380);
	const maxWavelength = $derived(props.maxWavelength ?? 700);
	const restProps = $derived.by(() => {
		const {
			lines: _lines,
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
		get minWavelength(): typeof minWavelength {
			return minWavelength;
		},
		get maxWavelength(): typeof maxWavelength {
			return maxWavelength;
		},
		get restProps(): typeof restProps {
			return restProps;
		}
	};
}
export default createAbsorptionSpectrumBandComponentState;
