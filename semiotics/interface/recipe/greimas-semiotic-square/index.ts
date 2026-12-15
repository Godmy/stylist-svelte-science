import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_SEMIOTICS_GREIMAS_SEMIOTIC_SQUARE_ZONE } from '$stylist/semiotics/const/array/greimas-semiotic-square-zone';

/** Greimas semiotic square on MatrixLayout: Two opposed terms, their negations and the meanings between them. */
export interface RecipeGreimasSemioticSquare extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_SEMIOTICS_GREIMAS_SEMIOTIC_SQUARE_ZONE)[number]>
	]
> {}
