import type { RecipeTrafficAnalytics } from '$stylist/marketing/interface/recipe/traffic-analytics';
import type { TokenTimeRange } from '$stylist/calendar/type/alias/token-time-range';
import { MARKETING_TRAFFIC_ANALYTICS_MESSAGE } from '$stylist/marketing/const/record/traffic-analytics-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';

export function createTrafficAnalyticsState(getProps: () => RecipeTrafficAnalytics) {
	const props = $derived(getProps());
	const t = useMessage(MARKETING_TRAFFIC_ANALYTICS_MESSAGE);
	const title = $derived(props.title ?? t('title'));
	const subtitle = $derived(props.subtitle);
	const totalVisitors = $derived(props.totalVisitors ?? 0);
	const uniqueVisitors = $derived(props.uniqueVisitors ?? 0);
	const pageViews = $derived(props.pageViews ?? 0);
	const timeOnPage = $derived(props.timeOnPage ?? '0s');
	const bounceRate = $derived(props.bounceRate ?? 0);
	const trafficSources = $derived(props.trafficSources ?? []);
	const trafficData = $derived(props.trafficData ?? []);
	const timeRange = $derived(props.timeRange ?? '7d');
	const onTimeRangeChange = $derived(props.onTimeRangeChange);
	const className = $derived(props.class ?? '');
	const headerClassName = $derived(props.headerClass ?? '');
	const summaryClassName = $derived(props.summaryClass ?? '');
	const chartClassName = $derived(props.chartClass ?? '');
	const sourcesClassName = $derived(props.sourcesClass ?? '');
	const maxValue = $derived(Math.max(...trafficData.map((d) => d.value), 100));

	let selectedTimeRange = $derived(timeRange);

	function handleTimeRangeChange(range: TokenTimeRange): void {
		selectedTimeRange = range;
		if (onTimeRangeChange) {
			onTimeRangeChange(range);
		}
	}

	const containerClasses = $derived(`ta-container ${className}`.trim());

	const restProps = $derived.by(() => {
		const {
			class: _class,
			headerClass: _headerClass,
			summaryClass: _summaryClass,
			chartClass: _chartClass,
			sourcesClass: _sourcesClass,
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
		get totalVisitors() {
			return totalVisitors;
		},
		get uniqueVisitors() {
			return uniqueVisitors;
		},
		get pageViews() {
			return pageViews;
		},
		get timeOnPage() {
			return timeOnPage;
		},
		get bounceRate() {
			return bounceRate;
		},
		get trafficSources() {
			return trafficSources;
		},
		get trafficData() {
			return trafficData;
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
		get maxValue() {
			return maxValue;
		},
		get containerClasses() {
			return containerClasses;
		},
		get headerClassName() {
			return headerClassName;
		},
		get summaryClassName() {
			return summaryClassName;
		},
		get chartClassName() {
			return chartClassName;
		},
		get sourcesClassName() {
			return sourcesClassName;
		},
		get restProps() {
			return restProps;
		},
		handleTimeRangeChange
	};
}

export default createTrafficAnalyticsState;
