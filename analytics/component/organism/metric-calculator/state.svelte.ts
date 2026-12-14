import { useFormat } from '$stylist/localization/function/hook/use-format';
import type { RecipeMetricCalculator } from '$stylist/analytics/interface/recipe/metric-calculator';
import type { AnalyticsMetricResult } from '$stylist/analytics/type/object/metric-result';

/** Input values of the calculator, the computed outputs and their locale formatting. */
export function createMetricCalculatorState(getProps: () => RecipeMetricCalculator) {
	const props = $derived(getProps());
	const format = useFormat();
	const values = $state<Record<string, number>>(
		Object.fromEntries(getProps().fields.map((field) => [field.id, field.value]))
	);
	const outputs = $derived(props.compute({ ...values }));
	return {
		values,
		get outputs() {
			return outputs;
		},
		update(id: string, value: number) {
			values[id] = Number.isFinite(value) ? value : 0;
			props.onchange?.({ ...values });
		},
		show(result: AnalyticsMetricResult, unavailable: string) {
			const value = outputs[result.id];
			if (value === undefined || !Number.isFinite(value)) return unavailable;
			const digits = { maximumFractionDigits: result.digits ?? 2 };
			if (result.format === 'percent')
				return format.number(value / 100, { style: 'percent', ...digits });
			if (result.format === 'money') return format.money(Math.round(value * 100));
			if (result.format === 'ratio') return `${format.number(value, digits)}×`;
			return format.number(value, digits);
		}
	};
}

export default createMetricCalculatorState;
