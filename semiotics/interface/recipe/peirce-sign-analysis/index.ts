import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_SEMIOTICS_PEIRCE_SIGN_ANALYSIS_ZONE } from '$stylist/semiotics/const/array/peirce-sign-analysis-zone';

/** Peirce sign analysis on RadialLayout: The sign as a triad: what stands, for what, and for whom. */
export interface RecipePeirceSignAnalysis extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_SEMIOTICS_PEIRCE_SIGN_ANALYSIS_ZONE)[number]>,
		{
			/** Title of the centre; the default centre name when omitted. */
			subject?: string;
		}
	]
> {}
