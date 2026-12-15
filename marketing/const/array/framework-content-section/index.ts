/**
 * Standard sections of a content file, in reading order: `use` (when to apply) and `limits`
 * (where it fails) are reference; `steps`, `example` and `checklist` are practice. A file may
 * add sections of its own with any other id.
 */
export const TOKEN_FRAMEWORK_CONTENT_SECTION = [
	'use',
	'limits',
	'steps',
	'example',
	'checklist'
] as const;
