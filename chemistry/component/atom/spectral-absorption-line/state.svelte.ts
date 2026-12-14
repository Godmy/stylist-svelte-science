import type { RecipeSpectralAbsorptionLine } from '$stylist/chemistry/interface/recipe/spectral-absorption-line';
import { CHEMISTRY_SPECTRAL_ABSORPTION_LINE_MESSAGE } from '$stylist/chemistry/const/record/spectral-absorption-line-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';
/** Reactive behavior of spectral-absorption-line; props are read lazily when needed. */
export function createSpectralAbsorptionLineComponentState(
	getProps: () => RecipeSpectralAbsorptionLine
) {
	const props = $derived(getProps());
	const t = useMessage(CHEMISTRY_SPECTRAL_ABSORPTION_LINE_MESSAGE);
	const minWavelength = $derived(props.minWavelength ?? 380);
	const maxWavelength = $derived(props.maxWavelength ?? 700);
	const span = $derived(Math.max(maxWavelength - minWavelength, 1));
	const position = $derived(((props.line.wavelength - minWavelength) / span) * 100);
	const width = $derived(Math.max(1, Math.round(props.line.intensity * 5)));
	const opacity = $derived(Math.min(Math.max(0.35 + props.line.intensity * 0.55, 0.35), 0.95));
	const restProps = $derived.by(() => {
		const {
			line: _line,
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
		get position(): typeof position {
			return position;
		},
		get width(): typeof width {
			return width;
		},
		get opacity(): typeof opacity {
			return opacity;
		},
		get restProps(): typeof restProps {
			return restProps;
		}
	};
}
export default createSpectralAbsorptionLineComponentState;
