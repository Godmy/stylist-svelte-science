import { loadFrameworkContent } from '$stylist/marketing/function/async/framework-content';
import { resolveFrameworkContentStatus } from '$stylist/marketing/function/resolve/framework-content-status';
import { useLocale } from '$stylist/localization/function/hook/use-locale';
import type { RecipeFrameworkGuide } from '$stylist/marketing/interface/recipe/framework-guide';
import type { FrameworkContent } from '$stylist/marketing/type/object/framework-content';

/** Loads the content of the family in the current locale and groups its sections by kind. */
export function createFrameworkGuideState(getProps: () => RecipeFrameworkGuide) {
	const props = $derived(getProps());
	const locale = useLocale();
	let content = $state<FrameworkContent | undefined>(undefined);
	let loading = $state(true);
	$effect(() => {
		const request = { library: props.library, family: props.family };
		const requested = { locale: locale.locale, fallback: locale.fallback };
		let cancelled = false;
		loading = true;
		loadFrameworkContent({ ...request, ...requested })
			.then((result) => {
				if (cancelled) return;
				content = result;
				loading = false;
			})
			.catch(() => {
				if (cancelled) return;
				content = undefined;
				loading = false;
			});
		return () => {
			cancelled = true;
		};
	});
	const groups = $derived(
		content
			? [
					{
						kind: 'reference' as const,
						sections: content.sections.filter((section) => section.kind !== 'practice')
					},
					{
						kind: 'practice' as const,
						sections: content.sections.filter((section) => section.kind === 'practice')
					}
				].filter((group) => group.sections.length > 0)
			: []
	);
	const status = $derived(content ? resolveFrameworkContentStatus(content.meta) : undefined);
	return {
		get content() {
			return content;
		},
		get loading() {
			return loading;
		},
		get groups() {
			return groups;
		},
		get status() {
			return status;
		},
		label(key: string) {
			return (
				props.labels?.[key] ??
				key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, (first) => first.toUpperCase())
			);
		},
		related(id: string) {
			return id.split('/').at(-1)!.replace(/-/g, ' ');
		}
	};
}

export default createFrameworkGuideState;
