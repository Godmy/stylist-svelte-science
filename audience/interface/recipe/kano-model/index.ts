import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_AUDIENCE_KANO_MODEL_ZONE } from '$stylist/audience/const/array/kano-model-zone';

/** Kano model on MatrixLayout: Features sorted by how their presence and absence change satisfaction. */
export interface RecipeKanoModel extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_AUDIENCE_KANO_MODEL_ZONE)[number]>,
		{
			/** Metric or badge shown in each zone, for example a conversion rate. */
			values?: Partial<Record<(typeof TOKEN_AUDIENCE_KANO_MODEL_ZONE)[number], string>>;
		}
	]
> {}
