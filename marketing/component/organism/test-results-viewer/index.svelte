<script lang="ts">
	import BaseIcon from '$stylist/svg/component/atom/icon/index.svelte';
	const BarChart3 = 'chart';
	const TrendingUp = 'trending-up';
	const AlertTriangle = 'alert';
	const CheckCircle = 'check-circle';
	const Users = 'cabinet-users';
	const Activity = 'activity';

	import type { RecipeTestResultsViewer } from '$stylist/marketing/interface/recipe/test-results-viewer';
	import createTestResultsViewerState from '$stylist/marketing/component/organism/test-results-viewer/state.svelte';

	import { MARKETING_TEST_RESULTS_VIEWER_MESSAGE } from '$stylist/marketing/const/record/test-results-viewer-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { useFormat } from '$stylist/localization/function/hook/use-format';

	let props: RecipeTestResultsViewer = $props();
	const state = createTestResultsViewerState(() => props);
	const t = useMessage(MARKETING_TEST_RESULTS_VIEWER_MESSAGE);
	const format = useFormat();
	const pct = (value: number, digits = 2) =>
		format.number(value / 100, {
			style: 'percent',
			minimumFractionDigits: digits,
			maximumFractionDigits: digits
		});
</script>

<div class={state.containerClasses} {...state.restProps}>
	<div class={state.headerClasses}>
		<div class="trv-row">
			<BaseIcon
				name={BarChart3}
				size={24}
				style="margin-right: 0.5rem; color: var(--color-text-secondary)"
			/>
			<h3 class="trv-title">{state.title}</h3>
		</div>
		<p class="trv-subtitle">{state.description}</p>
	</div>

	<div class={`trv-body ${state.resultsClassName}`}>
		<!-- Test Overview -->
		<div class="trv-overview-grid">
			<div class="trv-stat-card">
				<div class="trv-row">
					<div class="trv-icon-box trv-icon-box--primary">
						<BaseIcon name={Activity} size={20} style="color: var(--color-primary-600)" />
					</div>
					<div class="trv-stat-content">
						<p class="trv-stat-label">{t('status')}</p>
						<p
							class={`trv-stat-value ${
								state.testOverview.status === 'completed'
									? 'trv-text--success'
									: state.testOverview.status === 'running'
										? 'trv-text--primary'
										: 'trv-text--warning'
							}`}
						>
							{t(state.testOverview.status)}
						</p>
					</div>
				</div>
			</div>

			<div class="trv-stat-card">
				<div class="trv-row">
					<div class="trv-icon-box trv-icon-box--primary">
						<BaseIcon name={Users} size={20} style="color: var(--color-primary-600)" />
					</div>
					<div class="trv-stat-content">
						<p class="trv-stat-label">{t('visitors')}</p>
						<p class="trv-stat-value trv-text--primary-value">
							{format.number(state.totalVisitors)}
						</p>
					</div>
				</div>
			</div>

			<div class="trv-stat-card">
				<div class="trv-row">
					<div class="trv-icon-box trv-icon-box--success">
						<BaseIcon name={CheckCircle} size={20} style="color: var(--color-success-600)" />
					</div>
					<div class="trv-stat-content">
						<p class="trv-stat-label">{t('conversions')}</p>
						<p class="trv-stat-value trv-text--primary-value">
							{format.number(state.totalConversions)}
						</p>
					</div>
				</div>
			</div>

			<div class="trv-stat-card">
				<div class="trv-row">
					<div class="trv-icon-box trv-icon-box--secondary">
						<BaseIcon name={TrendingUp} size={20} style="color: var(--color-secondary-600)" />
					</div>
					<div class="trv-stat-content">
						<p class="trv-stat-label">{t('overall')}</p>
						<p class="trv-stat-value trv-text--primary-value">
							{pct(state.overallConversionRate)}
						</p>
					</div>
				</div>
			</div>
		</div>

		<!-- Variants Detail -->
		<div class="trv-section">
			<h4 class="trv-section-title">{t('variants')}</h4>
			<div class="trv-variants-grid">
				{#each state.testResults as result, resultIndex (resultIndex)}
					<div
						class={`trv-variant-card ${
							result.status === 'winning'
								? 'trv-variant-card--winning'
								: result.status === 'losing'
									? 'trv-variant-card--losing'
									: 'trv-variant-card--neutral'
						}`}
					>
						<div
							class={`trv-variant-header ${
								result.status === 'winning'
									? 'trv-text--success'
									: result.status === 'losing'
										? 'trv-text--danger'
										: 'trv-text--primary-value'
							}`}
						>
							<h5 class="trv-variant-name">{result.variantName}</h5>
							<span
								class={`trv-badge ${
									result.status === 'winning'
										? 'trv-badge--winning'
										: result.status === 'losing'
											? 'trv-badge--losing'
											: 'trv-badge--neutral'
								}`}
							>
								{t(result.status)}
							</span>
						</div>

						<div class="trv-metric-list">
							<div class="trv-metric-row">
								<span class="trv-metric-label">{t('variantVisitors')}</span>
								<span class="trv-metric-value">{format.number(result.visitors)}</span>
							</div>

							<div class="trv-metric-row">
								<span class="trv-metric-label">{t('variantConversions')}</span>
								<span class="trv-metric-value">{format.number(result.conversions)}</span>
							</div>

							<div class="trv-metric-row">
								<span class="trv-metric-label">{t('conversionRate')}</span>
								<span class="trv-metric-value">{result.conversionRate.toFixed(2)}%</span>
							</div>

							{#if result.improvement !== 0}
								<div class="trv-metric-row">
									<span class="trv-metric-label">{t('improvement')}</span>
									<span
										class={`trv-metric-value trv-metric-value--colored ${
											result.improvement > 0 ? 'trv-text--success' : 'trv-text--danger'
										}`}
									>
										{result.improvement > 0 ? '+' : ''}{pct(result.improvement)}
									</span>
								</div>
							{/if}

							{#if state.showStatisticalSignificance}
								<div class="trv-metric-row">
									<span class="trv-metric-label">{t('significance')}</span>
									<span
										class={`trv-metric-value trv-metric-value--colored ${
											result.statisticalSignificance >= 95
												? 'trv-text--success'
												: result.statisticalSignificance >= 90
													? 'trv-text--warning'
													: 'trv-text--danger'
										}`}
									>
										{result.statisticalSignificance.toFixed(1)}%
									</span>
								</div>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		</div>

		<!-- Charts -->
		{#if state.showCharts}
			<div class={`trv-chart-box ${state.chartClassName}`}>
				<h4 class="trv-section-title">{t('visualization')}</h4>

				<!-- Conversion Rate Chart -->
				<div class="trv-chart-cr">
					<h5 class="trv-chart-subtitle">{t('ratesByVariant')}</h5>
					<div class="trv-bar-chart">
						{#each state.testResults as result, resultIndex2 (resultIndex2)}
							<div class="trv-bar-col">
								<div
									class="trv-bar"
									style={`height: ${result.conversionRate * 2}px; min-height: var(--space-1);`}
									title={`${result.variantName}: ${pct(result.conversionRate)}`}
								></div>
								<span class="trv-bar-name">{result.variantName}</span>
								<span class="trv-bar-pct">{result.conversionRate.toFixed(2)}%</span>
							</div>
						{/each}
					</div>
				</div>

				<!-- Statistical Significance Chart -->
				{#if state.showStatisticalSignificance}
					<div>
						<h5 class="trv-chart-subtitle">{t('significanceChart')}</h5>
						<div class="trv-sig-list">
							{#each state.testResults as result, resultIndex3 (resultIndex3)}
								<div>
									<div class="trv-sig-row">
										<span>{result.variantName}</span>
										<span>{result.statisticalSignificance.toFixed(1)}%</span>
									</div>
									<div class="trv-sig-track">
										<div
											class={`trv-sig-fill ${
												result.statisticalSignificance >= 95
													? 'trv-sig-fill--high'
													: result.statisticalSignificance >= 90
														? 'trv-sig-fill--mid'
														: 'trv-sig-fill--low'
											}`}
											style={`width: ${result.statisticalSignificance}%`}
										></div>
									</div>
								</div>
							{/each}
						</div>
					</div>
				{/if}
			</div>
		{/if}

		<!-- Recommendation -->
		{#if state.bestVariant}
			<div class="trv-recommendation">
				<div class="trv-rec-row">
					<div class="trv-rec-icon">
						<BaseIcon name={CheckCircle} size={20} style="color: var(--color-primary-400)" />
					</div>
					<div class="trv-rec-content">
						<h4 class="trv-rec-title">{t('recommendation')}</h4>
						<div class="trv-rec-body">
							<p>
								{t('winner', {
									variant: state.bestVariant.variantName,
									rate: pct(state.bestVariant.conversionRate)
								})}
								{state.bestVariant.improvement > 0
									? t('better', { improvement: pct(state.bestVariant.improvement) })
									: t('similar')}
							</p>
						</div>
					</div>
				</div>
			</div>
		{/if}
	</div>

	<div class={`trv-footer ${state.footerClassName}`}>
		<div class="trv-footer-row">
			<div>{t('analysis')}</div>
			<div>
				{#if state.testOverview.confidence >= 95}
					<span class="trv-confidence trv-text--success">
						<BaseIcon name={CheckCircle} size={16} style="margin-right: 0.25rem" />
						{t('significant', { confidence: pct(state.testOverview.confidence, 1) })}
					</span>
				{:else}
					<span class="trv-confidence trv-text--warning">
						<BaseIcon name={AlertTriangle} size={16} style="margin-right: 0.25rem" />
						{t('lowConfidence', { confidence: pct(state.testOverview.confidence, 1) })}
					</span>
				{/if}
			</div>
		</div>
	</div>
</div>

<style>
	.trv-container {
		border-radius: 0.5rem;
		border: 1px solid var(--color-border-primary);
		background-color: var(--color-background-primary);
		box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
		overflow: hidden;
	}
	.trv-header {
		border-bottom: 1px solid var(--color-border-primary);
		padding: 1.25rem 1.5rem;
	}
	.trv-row {
		display: flex;
		align-items: center;
	}

	.trv-title {
		font-size: 1.125rem;
		font-weight: 500;
		color: var(--color-text-primary);
	}
	.trv-subtitle {
		margin-top: 0.25rem;
		font-size: 0.875rem;
		color: var(--color-text-secondary);
	}
	.trv-body {
		padding: 1.5rem;
	}

	.trv-overview-grid {
		margin-bottom: 2rem;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.5rem;
	}

	.trv-stat-card {
		border-radius: 0.5rem;
		border: 1px solid;
		padding: 1rem;
	}

	.trv-icon-box {
		border-radius: 0.375rem;
		padding: 0.5rem;
	}

	.trv-icon-box--primary {
		background-color: var(--color-primary-100);
	}
	.trv-icon-box--success {
		background-color: var(--color-success-100);
	}
	.trv-icon-box--secondary {
		background-color: var(--color-secondary-100);
	}

	.trv-stat-content {
		margin-left: 1rem;
	}
	.trv-stat-label {
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-secondary);
	}
	.trv-stat-value {
		font-size: 1.25rem;
		font-weight: 600;
	}

	.trv-text--primary-value {
		color: var(--color-text-primary);
	}
	.trv-text--success {
		color: var(--color-success-600);
	}
	.trv-text--danger {
		color: var(--color-danger-600);
	}
	.trv-text--warning {
		color: #ca8a04;
	}
	.trv-text--primary {
		color: var(--color-primary-600);
	}

	.trv-section {
		margin-bottom: 2rem;
	}
	.trv-section-title {
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-primary);
		margin-bottom: 1rem;
	}

	.trv-variants-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}

	.trv-variant-card {
		border-radius: 0.5rem;
		border: 1px solid;
		padding: 1.25rem;
	}

	.trv-variant-card--winning {
		border-color: var(--color-success-500);
		box-shadow: 0 0 0 2px #bbf7d0;
	}

	.trv-variant-card--losing {
		border-color: var(--color-danger-500);
	}
	.trv-variant-card--neutral {
		border-color: var(--color-border-primary);
	}

	.trv-variant-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	.trv-variant-name {
		font-size: 1.125rem;
		font-weight: 500;
	}

	.trv-badge {
		display: inline-flex;
		align-items: center;
		border-radius: 9999px;
		padding: 0.125rem 0.625rem;
		font-size: 0.75rem;
		font-weight: 500;
	}

	.trv-badge--winning {
		background-color: var(--color-success-100);
		color: var(--color-success-800);
	}
	.trv-badge--losing {
		background-color: var(--color-danger-100);
		color: var(--color-danger-800);
	}
	.trv-badge--neutral {
		background-color: var(--color-background-secondary);
		color: var(--color-text-primary);
	}

	.trv-metric-list {
		margin-top: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.trv-metric-row {
		display: flex;
		justify-content: space-between;
	}
	.trv-metric-label {
		font-size: 0.875rem;
		color: var(--color-text-secondary);
	}
	.trv-metric-value {
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-primary);
	}
	.trv-metric-value--colored {
		color: inherit;
	}

	.trv-chart-box {
		margin-bottom: 2rem;
		border-radius: 0.5rem;
		border: 1px solid;
		padding: 1rem;
	}

	.trv-chart-cr {
		margin-bottom: 1.5rem;
	}
	.trv-chart-subtitle {
		margin-bottom: 0.5rem;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-primary);
	}

	.trv-bar-chart {
		display: flex;
		height: 8rem;
		align-items: flex-end;
		gap: 0.5rem;
	}

	.trv-bar-col {
		display: flex;
		flex: 1;
		flex-direction: column;
		align-items: center;
	}

	.trv-bar {
		width: 100%;
		border-radius: 0.25rem 0.25rem 0 0;
		background-color: var(--color-primary-500);
		transition: background-color 0.15s;
	}

	.trv-bar:hover {
		background-color: var(--color-primary-600);
	}

	.trv-bar-name {
		margin-top: 0.5rem;
		font-size: 0.75rem;
		color: var(--color-text-secondary);
	}

	.trv-bar-pct {
		font-size: 0.75rem;
		color: var(--color-text-primary);
	}

	.trv-sig-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.trv-sig-row {
		margin-bottom: 0.25rem;
		display: flex;
		justify-content: space-between;
		font-size: 0.875rem;
	}

	.trv-sig-track {
		height: 0.625rem;
		width: 100%;
		border-radius: 9999px;
		background-color: var(--color-background-tertiary);
	}

	.trv-sig-fill {
		height: 0.625rem;
		border-radius: 9999px;
	}

	.trv-sig-fill--high {
		background-color: var(--color-success-500);
	}
	.trv-sig-fill--mid {
		background-color: #eab308;
	}
	.trv-sig-fill--low {
		background-color: var(--color-danger-500);
	}

	.trv-recommendation {
		border-radius: 0.5rem;
		border: 1px solid;
		background-color: var(--color-primary-50);
		padding: 1rem;
	}

	.trv-rec-row {
		display: flex;
		align-items: flex-start;
	}
	.trv-rec-icon {
		flex-shrink: 0;
	}
	.trv-rec-content {
		margin-left: 0.75rem;
	}
	.trv-rec-title {
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-primary-800);
	}
	.trv-rec-body {
		margin-top: 0.5rem;
		font-size: 0.875rem;
		color: var(--color-primary-700);
	}

	.trv-footer {
		border-top: 1px solid;
		padding: 1rem 1.5rem;
	}

	.trv-footer-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 0.75rem;
		color: var(--color-text-secondary);
	}

	.trv-confidence {
		display: inline-flex;
		align-items: center;
	}
</style>
