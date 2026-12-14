import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_SEMIOTICS_GREIMAS_SEMIOTIC_SQUARE_ZONE } from '$stylist/semiotics/const/array/greimas-semiotic-square-zone';

/** Greimas semiotic square on MatrixLayout: Two opposed terms, their negations and the meanings between them. */
export interface RecipeGreimasSemioticSquare extends ComputeIntersectAll<
	[SlotFrameworkEntries<(typeof TOKEN_SEMIOTICS_GREIMAS_SEMIOTIC_SQUARE_ZONE)[number]>]
> {}
