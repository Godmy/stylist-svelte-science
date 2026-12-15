import { TOKEN_FRAMEWORK_CONTENT_KIND } from '$stylist/marketing/const/array/framework-content-kind';
import { TOKEN_FRAMEWORK_CONTENT_LEVEL } from '$stylist/marketing/const/array/framework-content-level';
import { TOKEN_FRAMEWORK_CONTENT_STATUS } from '$stylist/marketing/const/array/framework-content-status';
import type { FrameworkContentDocument } from '$stylist/marketing/type/object/framework-content-document';
import type { FrameworkContentLibrary } from '$stylist/marketing/type/struct/framework-content-library';

/**
 * Problems of a domain's content, empty when it is complete: every expected family has facts
 * and a file per required locale; facts are valid; each file has a title, a summary, the
 * sections its kinds need, and example keys that are zones of the family.
 */
export function checkFrameworkContent(options: {
	library: FrameworkContentLibrary;
	documents: Readonly<Record<string, Readonly<Record<string, FrameworkContentDocument>>>>;
	families: readonly string[];
	zones?: Readonly<Record<string, readonly string[]>>;
	locales?: readonly string[];
}): string[] {
	const { library, documents, families, zones = {}, locales = ['en', 'ru'] } = options;
	const problems: string[] = [];
	const date = /^\d{4}-\d{2}-\d{2}$/;
	for (const family of families) {
		const meta = library.meta[family];
		const at = `${library.domain}/${family}`;
		if (!meta) {
			problems.push(`${at}: no data/json/${family}-content/index.json`);
			continue;
		}
		if (meta.id !== `${library.domain}/component/organism/${family}`)
			problems.push(`${at}: id ${meta.id} is not the component address`);
		if (
			meta.kind.length === 0 ||
			meta.kind.some((kind) => !TOKEN_FRAMEWORK_CONTENT_KIND.includes(kind))
		)
			problems.push(`${at}: bad kind`);
		if (!TOKEN_FRAMEWORK_CONTENT_STATUS.includes(meta.status)) problems.push(`${at}: bad status`);
		if (!TOKEN_FRAMEWORK_CONTENT_LEVEL.includes(meta.level)) problems.push(`${at}: bad level`);
		if (
			!date.test(meta.updated) ||
			!date.test(meta.reviewAfter) ||
			meta.reviewAfter <= meta.updated
		)
			problems.push(`${at}: updated/reviewAfter must be ISO dates, review after the update`);
		if (meta.sources.length === 0) problems.push(`${at}: no sources`);
		for (const id of meta.related) {
			if (!/^[a-z-]+\/component\/[a-z]+\/[a-z0-9-]+$/.test(id))
				problems.push(`${at}: bad related ${id}`);
			const [domain, , , other] = id.split('/');
			if (domain === library.domain && !library.meta[other!])
				problems.push(`${at}: related ${id} has no content`);
		}
		for (const locale of locales) {
			const document = documents[family]?.[locale];
			if (!document) {
				problems.push(`${at}: no data/md/${family}-content-${locale}/index.md`);
				continue;
			}
			if (!document.title || document.summary.length === 0)
				problems.push(`${at}/${locale}: title and summary are required`);
			const ids = new Set(document.sections.map((section) => section.id));
			const needs = [
				...(meta.kind.includes('reference') ? ['use', 'limits'] : []),
				...(meta.kind.includes('practice') ? ['steps'] : [])
			];
			for (const id of needs)
				if (!ids.has(id)) problems.push(`${at}/${locale}: no {#${id}} section`);
			const known = zones[family];
			for (const section of document.sections)
				for (const key of Object.keys(section.values))
					if (known && !known.includes(key)) problems.push(`${at}/${locale}: ${key} is not a zone`);
		}
	}
	for (const family of Object.keys(library.meta))
		if (!families.includes(family))
			problems.push(`${library.domain}/${family}: content without a component`);
	return problems;
}
