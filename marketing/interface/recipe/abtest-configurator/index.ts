import type { SlotABTestConfigurator as IABTestConfiguratorProps } from '$stylist/marketing/interface/slot/ab-test-configurator';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeAbtestConfigurator extends ComputeIntersectAll<
	[
		IABTestConfiguratorProps & {
			class?: string;
			headerClass?: string;
			formClass?: string;
			variantClass?: string;
			footerClass?: string;
		}
	]
> {}
