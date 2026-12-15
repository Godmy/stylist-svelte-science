import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkScores } from '$stylist/marketing/interface/slot/framework-scores';
import type { TOKEN_BRAND_MANAGEMENT_TONE_OF_VOICE_ZONE } from '$stylist/brand-management/const/array/tone-of-voice-zone';

/** Tone of voice on ScaleLayout, scores from 0 to 5: Four dimensions of tone, each from 1 to 5. */
export interface RecipeToneOfVoice extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkScores<(typeof TOKEN_BRAND_MANAGEMENT_TONE_OF_VOICE_ZONE)[number]>
	]
> {}
