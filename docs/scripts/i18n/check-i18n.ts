/**
 * Verifies that every Chinese document mirrors its English source.
 *
 * Compares frontmatter keys, heading count, fenced code blocks and component preview names.
 * Run after translating content: `tsx scripts/i18n/check-i18n.ts`
 */
import fs from "node:fs";
import path from "node:path";
import { previewProps } from "../../src/lib/i18n/preview-props.js";

const EN_DIR = path.resolve(process.cwd(), "content");
const ZH_DIR = path.join(EN_DIR, "zh");

function walk(dir: string, out: string[] = []): string[] {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full, out);
		else if (entry.name.endsWith(".md")) out.push(full);
	}
	return out;
}

function frontmatterKeys(source: string): string | null {
	const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	if (!match) return null;
	return match[1]
		.split(/\n(?=\S)/)
		.map((line) => line.split(":")[0].trim())
		.join(",");
}

const count = (source: string, regex: RegExp) => (source.match(regex) ?? []).length;

// These previews intentionally look the same in both languages. Review new entries rather
// than exempting entire component families: even an icon can have an accessible name.
const invariant = new Set([
	// Shapes, ratios and skeleton placeholders.
	"aspect-ratio-demo", "skeleton-avatar", "skeleton-card", "skeleton-demo", "skeleton-form", "skeleton-table", "skeleton-text",
	// Avatar names, initials, counts and the artwork's original title/artist.
	"avatar-badge", "avatar-badge-icon", "avatar-basic", "avatar-demo", "avatar-group", "avatar-group-count-icon", "avatar-size", "item-image-demo",
	// Source, terminal output, programming languages, package names and paths.
	"code-block-basic", "code-block-highlighted-lines", "code-block-languages", "code-block-line-numbers", "code-block-start-line", "code-block-wrap", "file-tree-demo", "typography-inline-code",
	// Arabic text demonstrates right-to-left scrolling.
	"scroll-fade-rtl",
]);
const previews = (source: string) =>
	[...source.matchAll(/<ComponentPreview\b[^>]*?\bname="([^"]+)"/g)].map((match) => match[1]).sort();
const seen = new Set<string>();

const problems: string[] = [];
const pairs = walk(ZH_DIR).map((file) => path.relative(ZH_DIR, file));
const missingEnglish: string[] = [];
const missingChinese = walk(EN_DIR)
	.filter((file) => !file.startsWith(ZH_DIR + path.sep))
	.map((file) => path.relative(EN_DIR, file))
	.filter((relative) => !fs.existsSync(path.join(ZH_DIR, relative)));

for (const relative of missingChinese) {
	problems.push(`missing Chinese translation: ${relative}`);
}

for (const relative of pairs) {
	const english = path.join(EN_DIR, relative);
	const chinese = path.join(ZH_DIR, relative);

	if (!fs.existsSync(english)) {
		missingEnglish.push(relative);
		continue;
	}

	const en = fs.readFileSync(english, "utf8");
	const zh = fs.readFileSync(chinese, "utf8");

	if (frontmatterKeys(en) !== frontmatterKeys(zh)) {
		problems.push(`frontmatter keys differ: ${relative}`);
	}

	const enHeadings = count(en, /^#{2,6} .+$/gm);
	const zhHeadings = count(zh, /^#{2,6} .+$/gm);
	if (enHeadings !== zhHeadings) {
		problems.push(`heading count ${zhHeadings}/${enHeadings}: ${relative}`);
	}

	const enFences = count(en, /^```/gm);
	const zhFences = count(zh, /^```/gm);
	if (enFences !== zhFences) {
		problems.push(`code fence count ${zhFences}/${enFences}: ${relative}`);
	}

	const names = previews(en);
	if (names.join(",") !== previews(zh).join(",")) {
		problems.push(`component previews differ: ${relative}`);
	}
	for (const name of names) {
		if (!seen.has(name) && !previewProps(name, "zh") && !invariant.has(name)) {
			problems.push(`missing preview translation or reviewed exemption: ${name} (${relative})`);
		}
		seen.add(name);
	}
}

if (missingEnglish.length) {
	console.error(`Missing English source for ${missingEnglish.length} Chinese file(s):`);
	for (const file of missingEnglish) console.error(`  content/${file}`);
}

if (problems.length) {
	console.error(`\n${problems.length} structural problem(s):`);
	for (const problem of problems) console.error(`  ${problem}`);
}

if (problems.length || missingEnglish.length) process.exit(1);

console.log(`OK: ${pairs.length} Chinese documents match their English sources; ${seen.size} distinct preview names accounted for.`);
