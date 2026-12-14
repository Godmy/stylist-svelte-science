import type { RecipeTestResultsViewer } from '$stylist/marketing/interface/recipe/test-results-viewer';
import type { SlotTestResult } from '$stylist/marketing/interface/slot/test-result';
import { MARKETING_TEST_RESULTS_VIEWER_MESSAGE } from '$stylist/marketing/const/record/test-results-viewer-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';

function getBestVariant(results: SlotTestResult[]): SlotTestResult | undefined {
	if (results.length === 0) return undefined;
	return results.reduce((best, current) =>
		current.conversionRate > best.conversionRate ? current : best
	);
}

export function createTestResultsViewerState(getProps: () => RecipeTestResultsViewer) {
	const props = $derived(getProps());
	const t = useMessage(MARKETING_TEST_RESULTS_VIEWER_MESSAGE);
	const testResults = $derived(props.testResults ?? []);
	const testOverview = $derived(props.testOverview);
	const title = $derived(props.title ?? t('title'));
	const description = $derived(props.description ?? t('description'));
	const showCharts = $derived(props.showCharts ?? true);
	const showStatisticalSignificance = $derived(props.showStatisticalSignificance ?? true);
	const className = $derived(props.class ?? '');
	const headerClassName = $derived(props.headerClass ?? '');
	const resultsClassName = $derived(props.resultsClass ?? '');
	const chartClassName = $derived(props.chartClass ?? '');
	const footerClassName = $derived(props.footerClass ?? '');

	const totalVisitors = $derived(testResults.reduce((sum, result) => sum + result.visitors, 0));
	const totalConversions = $derived(
		testResults.reduce((sum, result) => sum + result.conversions, 0)
	);
	const overallConversionRate = $derived(
		totalVisitors > 0 ? (totalConversions / totalVisitors) * 100 : 0
	);
	const bestVariant = $derived(getBestVariant(testResults));

	const containerClasses = $derived(`trv-container ${className}`.trim());
	const headerClasses = $derived(`trv-header ${headerClassName}`.trim());

	const restProps = $derived.by(() => {
		const {
			class: _class,
			headerClass: _headerClass,
			resultsClass: _resultsClass,
			chartClass: _chartClass,
			footerClass: _footerClass,
			...rest
		} = props;
		return rest;
	});

	return {
		get testResults() {
			return testResults;
		},
		get testOverview() {
			return testOverview;
		},
		get title() {
			return title;
		},
		get description() {
			return description;
		},
		get showCharts() {
			return showCharts;
		},
		get showStatisticalSignificance() {
			return showStatisticalSignificance;
		},
		get totalVisitors() {
			return totalVisitors;
		},
		get totalConversions() {
			return totalConversions;
		},
		get overallConversionRate() {
			return overallConversionRate;
		},
		get bestVariant() {
			return bestVariant;
		},
		get containerClasses() {
			return containerClasses;
		},
		get headerClasses() {
			return headerClasses;
		},
		get resultsClassName() {
			return resultsClassName;
		},
		get chartClassName() {
			return chartClassName;
		},
		get footerClassName() {
			return footerClassName;
		},
		get restProps() {
			return restProps;
		}
	};
}

export default createTestResultsViewerState;
