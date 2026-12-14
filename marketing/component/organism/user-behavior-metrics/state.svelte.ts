import type { RecipeUserBehaviorMetrics } from '$stylist/marketing/interface/recipe/user-behavior-metrics';
import type { TokenTimeRange } from '$stylist/calendar/type/alias/token-time-range';
import { MARKETING_USER_BEHAVIOR_METRICS_MESSAGE } from '$stylist/marketing/const/record/user-behavior-metrics-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';

export function createUserBehaviorMetricsState(getProps: () => RecipeUserBehaviorMetrics) {
	const props = $derived(getProps());
	const t = useMessage(MARKETING_USER_BEHAVIOR_METRICS_MESSAGE);
	const title = $derived(props.title ?? t('title'));
	const subtitle = $derived(props.subtitle);
	const metrics = $derived(props.metrics ?? []);
	const timeRange = $derived(props.timeRange ?? '7d');
	const onTimeRangeChange = $derived(props.onTimeRangeChange);
	const className = $derived(props.class ?? '');
	const headerClassName = $derived(props.headerClass ?? '');
	const metricsClassName = $derived(props.metricsClass ?? '');
	const metricCardClassName = $derived(props.metricCardClass ?? '');

	let selectedTimeRange = $derived(timeRange);

	function handleTimeRangeChange(range: TokenTimeRange): void {
		selectedTimeRange = range;
		if (onTimeRangeChange) {
			onTimeRangeChange(range);
		}
	}

	const containerClasses = $derived(`ubm-container ${className}`.trim());

	const restProps = $derived.by(() => {
		const {
			class: _class,
			headerClass: _headerClass,
			metricsClass: _metricsClass,
			metricCardClass: _metricCardClass,
			...rest
		} = props;
		return rest;
	});

	return {
		get title() {
			return title;
		},
		get subtitle() {
			return subtitle;
		},
		get metrics() {
			return metrics;
		},
		get timeRange() {
			return timeRange;
		},
		get selectedTimeRange() {
			return selectedTimeRange;
		},
		set selectedTimeRange(v: TokenTimeRange) {
			selectedTimeRange = v;
		},
		get containerClasses() {
			return containerClasses;
		},
		get headerClassName() {
			return headerClassName;
		},
		get metricsClassName() {
			return metricsClassName;
		},
		get metricCardClassName() {
			return metricCardClassName;
		},
		get restProps() {
			return restProps;
		},
		handleTimeRangeChange
	};
}

export default createUserBehaviorMetricsState;
