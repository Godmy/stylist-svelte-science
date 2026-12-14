import type { RecipeAbtestConfigurator } from '$stylist/marketing/interface/recipe/abtest-configurator';
import { untrack } from 'svelte';
import { MarketingManager } from '$stylist/marketing/class/manager/marketing';
import { MARKETING_ABTEST_CONFIGURATOR_MESSAGE } from '$stylist/marketing/const/record/abtest-configurator-message';
import { useMessage } from '$stylist/localization/function/hook/use-message';

import type { SlotABTest as ABTest } from '$stylist/marketing/interface/slot/ab-test';
import { now } from '$stylist/calendar/function/script/date/now';
import { toDate } from '$stylist/calendar/function/script/date/to-date';
export function createABTestConfiguratorState(getProps: () => RecipeAbtestConfigurator) {
	const props = $derived(getProps());
	const t = useMessage(MARKETING_ABTEST_CONFIGURATOR_MESSAGE);
	const initialTest = $derived(props.initialTest);
	const onSave = $derived(props.onSave);
	const onStart = $derived(props.onStart);
	const onPause = $derived(props.onPause);
	const onComplete = $derived(props.onComplete);
	const className = $derived(props.class ?? '');
	const headerClassName = $derived(props.headerClass ?? '');
	const formClassName = $derived(props.formClass ?? '');
	const variantClassName = $derived(props.variantClass ?? '');
	const footerClassName = $derived(props.footerClass ?? '');
	const containerClasses = $derived(`abt-container ${className}`.trim());
	const headerClasses = $derived(`abt-header ${headerClassName}`.trim());
	const formClasses = $derived(`abt-form ${formClassName}`.trim());
	const footerClasses = $derived(`abt-footer ${footerClassName}`.trim());

	let test = $state<ABTest>(
		untrack(() => ({
			id: initialTest?.id || `test-${Date.now()}`,
			name: initialTest?.name || t('newTest'),
			description: initialTest?.description || '',
			variants: initialTest?.variants || [
				{
					id: 'a',
					name: t('control'),
					description: t('controlDescription'),
					weight: 50,
					isActive: true
				},
				{
					id: 'b',
					name: t('variant'),
					description: t('variantDescriptionDefault'),
					weight: 50,
					isActive: true
				}
			],
			startDate: initialTest?.startDate || now(),
			endDate: initialTest?.endDate,
			status: initialTest?.status || 'draft',
			targetAudience: initialTest?.targetAudience || t('allUsers'),
			successMetrics: initialTest?.successMetrics || [t('conversionRate'), t('engagement')]
		}))
	);

	// Date inputs edit the test dates directly; the strings are views of them.
	const startDateString = $derived(test.startDate.toISOString().split('T')[0]);
	const endDateString = $derived(test.endDate ? test.endDate.toISOString().split('T')[0] : '');

	let newVariantName = $state('');
	let newVariantDescription = $state('');
	let newVariantWeight = $state(0);
	let errors = $state<Record<string, string>>({});

	const totalWeight = $derived(MarketingManager.calculateABTestTotalWeight(test.variants));

	/** Read at call time, so the messages follow the current locale. */
	function validationMessages() {
		return {
			name: t('nameRequired'),
			variants: t('variantsRequired'),
			weights: (total: number) => t('weightsTotal', { total })
		};
	}

	function saveTest(): void {
		const validationErrors = MarketingManager.validateABTest(test, validationMessages());
		errors = validationErrors;
		if (Object.keys(validationErrors).length === 0 && onSave) {
			onSave(test);
		}
	}

	function addVariant(): void {
		if (!newVariantName.trim()) {
			errors.newVariant = t('variantNameRequired');
			return;
		} else {
			errors.newVariant = '';
		}
		test = MarketingManager.addABTestVariant(
			test,
			newVariantName,
			newVariantDescription,
			newVariantWeight
		);
		newVariantName = '';
		newVariantDescription = '';
		newVariantWeight = 0;
	}

	function handleRemoveVariant(id: string): void {
		test = MarketingManager.removeABTestVariant(test, id);
	}

	function handleUpdateWeight(id: string, weight: number): void {
		test = MarketingManager.updateABTestVariantWeight(test, id, weight);
	}

	function handleToggleStatus(id: string): void {
		test = MarketingManager.toggleABTestVariantStatus(test, id);
	}

	function startTest(): void {
		const validationErrors = MarketingManager.validateABTest(test, validationMessages());
		errors = validationErrors;
		if (Object.keys(validationErrors).length === 0 && onStart) {
			test.status = 'running';
			test.startDate = now();
			onStart(test.id);
		}
	}

	function pauseTest(): void {
		if (onPause) {
			test.status = 'paused';
			onPause(test.id);
		}
	}

	function completeTest(): void {
		if (onComplete) {
			test.status = 'completed';
			onComplete(test.id);
		}
	}

	const restProps = $derived.by(() => {
		const {
			class: _class,
			headerClass: _headerClass,
			formClass: _formClass,
			variantClass: _variantClass,
			footerClass: _footerClass,
			...rest
		} = props;
		return rest;
	});

	return {
		get test() {
			return test;
		},
		set test(v: ABTest) {
			test = v;
		},
		get startDateString() {
			return startDateString;
		},
		set startDateString(v: string) {
			// An emptied date field keeps the start date: the test always has one.
			if (v) test.startDate = toDate(v);
		},
		get endDateString() {
			return endDateString;
		},
		set endDateString(v: string) {
			test.endDate = v ? toDate(v) : undefined;
		},
		get newVariantName() {
			return newVariantName;
		},
		set newVariantName(v: string) {
			newVariantName = v;
		},
		get newVariantDescription() {
			return newVariantDescription;
		},
		set newVariantDescription(v: string) {
			newVariantDescription = v;
		},
		get newVariantWeight() {
			return newVariantWeight;
		},
		set newVariantWeight(v: number) {
			newVariantWeight = v;
		},
		get errors() {
			return errors;
		},
		set errors(v: Record<string, string>) {
			errors = v;
		},
		get totalWeight() {
			return totalWeight;
		},
		get containerClasses() {
			return containerClasses;
		},
		get headerClasses() {
			return headerClasses;
		},
		get formClasses() {
			return formClasses;
		},
		get variantClassName() {
			return variantClassName;
		},
		get footerClasses() {
			return footerClasses;
		},
		get restProps() {
			return restProps;
		},
		saveTest,
		addVariant,
		handleRemoveVariant,
		handleUpdateWeight,
		handleToggleStatus,
		startTest,
		pauseTest,
		completeTest
	};
}

export default createABTestConfiguratorState;
