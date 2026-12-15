import { FRAMEWORK_CONTENT_SECTION_KIND } from '$stylist/marketing/const/map/framework-content-section-kind';
import type { FrameworkContentDocument } from '$stylist/marketing/type/object/framework-content-document';
import type { FrameworkContentSection } from '$stylist/marketing/type/object/framework-content-section';

/**
 * Parses a content file. `# Title` opens it and the paragraphs below form the summary;
 * `## Heading {#id}` opens a section (headings are translated, ids are not). In a section,
 * `- item` / `1. item` / `- [ ] item` lines are list items, `- key: text` lines with a
 * camelCase key are example values, other lines are paragraphs; blank lines split paragraphs.
 */
export function transformFrameworkContentMarkdown(source: string): FrameworkContentDocument {
	let title = '';
	const summary: string[] = [];
	const sections: FrameworkContentSection[] = [];
	type Draft = {
		id: string;
		title: string;
		text: string[];
		items: string[];
		ordered: boolean;
		values: Record<string, string>;
	};
	let current: Draft | undefined;
	let paragraph: string[] = [];
	const flush = () => {
		if (paragraph.length === 0) return;
		(current ? current.text : summary).push(paragraph.join(' '));
		paragraph = [];
	};
	const close = () => {
		flush();
		if (!current) return;
		const kind = (FRAMEWORK_CONTENT_SECTION_KIND as Record<string, 'reference' | 'practice'>)[
			current.id
		];
		sections.push(kind ? { ...current, kind } : current);
		current = undefined;
	};
	for (const raw of source.replace(/\r\n?/g, '\n').split('\n')) {
		const line = raw.trim();
		if (line.startsWith('<!--')) continue;
		const heading = /^(#{1,2})\s+(.+?)\s*(?:\{#([\w-]+)\})?$/.exec(line);
		if (heading) {
			if (heading[1] === '#') {
				flush();
				title = heading[2]!;
				continue;
			}
			close();
			const id =
				heading[3] ??
				heading[2]!
					.toLowerCase()
					.replace(/[^\p{L}\p{N}]+/gu, '-')
					.replace(/^-|-$/g, '');
			current = { id, title: heading[2]!, text: [], items: [], ordered: false, values: {} };
			continue;
		}
		if (line === '') {
			flush();
			continue;
		}
		const item = /^(?:[-*]|(\d+)[.)])\s+(?:\[[ xX]\]\s+)?(.*)$/.exec(line);
		if (item && current) {
			flush();
			const pair = /^([a-z][A-Za-z0-9]*):\s+(.+)$/.exec(item[2]!);
			if (pair && !item[1]) current.values[pair[1]!] = pair[2]!;
			else {
				current.items.push(item[2]!);
				if (item[1]) current.ordered = true;
			}
			continue;
		}
		paragraph.push(line);
	}
	close();
	return { title, summary, sections };
}
