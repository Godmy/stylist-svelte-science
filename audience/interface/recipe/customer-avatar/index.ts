import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_AUDIENCE_CUSTOMER_AVATAR_ZONE } from '$stylist/audience/const/array/customer-avatar-zone';

/** Customer avatar on MatrixLayout: One typical customer in detail: who they are, what they want, what stops them and what makes them act. */
export interface RecipeCustomerAvatar extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkEntries<(typeof TOKEN_AUDIENCE_CUSTOMER_AVATAR_ZONE)[number]>]
> {}
