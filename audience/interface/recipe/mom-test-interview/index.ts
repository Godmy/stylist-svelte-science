import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_AUDIENCE_MOM_TEST_INTERVIEW_ZONE } from '$stylist/audience/const/array/mom-test-interview-zone';

/** Customer interview (The Mom Test) written block by block in StructuredTextEditor: Questions about past behaviour instead of opinions and promises about the future. */
export interface RecipeMomTestInterview extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkText<(typeof TOKEN_AUDIENCE_MOM_TEST_INTERVIEW_ZONE)[number]>]
> {}
