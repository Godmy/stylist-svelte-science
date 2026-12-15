/**
 * Editorial state of content: `draft` is written but not checked by an expert, `reviewed` is
 * checked, `outdated` needs a new check (set by hand or when `reviewAfter` has passed).
 */
export const TOKEN_FRAMEWORK_CONTENT_STATUS = ['draft', 'reviewed', 'outdated'] as const;
