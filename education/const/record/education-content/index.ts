import { createFrameworkContentLibrary } from '$stylist/marketing/function/create/framework-content-library';
import type { FrameworkContentLibrary } from '$stylist/marketing/type/struct/framework-content-library';

/**
 * Content of the education domain on disk: `data/json/<family>-content/index.json` holds the facts,
 * `data/md/<family>-content-<locale>/index.md` the text of each language, loaded on demand.
 */
export const EDUCATION_CONTENT: FrameworkContentLibrary = createFrameworkContentLibrary(
	'education',
	import.meta.glob('../../../data/json/*-content/index.json', { eager: true, import: 'default' }),
	import.meta.glob('../../../data/md/*-content-*/index.md', { query: '?raw', import: 'default' })
);
