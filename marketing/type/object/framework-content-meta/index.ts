import type { TokenFrameworkContentKind } from '$stylist/marketing/type/alias/framework-content-kind';
import type { TokenFrameworkContentLevel } from '$stylist/marketing/type/alias/framework-content-level';
import type { TokenFrameworkContentStatus } from '$stylist/marketing/type/alias/framework-content-status';
import type { FrameworkContentSource } from '$stylist/marketing/type/object/framework-content-source';

/**
 * Language-neutral facts about a component's content, `data/json/<family>-content/index.json`.
 * `id` is the component address; `updated` and `reviewAfter` are ISO dates; `related` holds
 * addresses of other components. Texts live in `data/md/<family>-content-<locale>/index.md`.
 */
export type FrameworkContentMeta = {
	readonly id: string;
	readonly kind: readonly TokenFrameworkContentKind[];
	readonly status: TokenFrameworkContentStatus;
	readonly version: number;
	readonly updated: string;
	readonly reviewAfter: string;
	readonly level: TokenFrameworkContentLevel;
	readonly tags: readonly string[];
	readonly origin?: { readonly author: string; readonly year?: number };
	readonly sources: readonly FrameworkContentSource[];
	readonly related: readonly string[];
};
