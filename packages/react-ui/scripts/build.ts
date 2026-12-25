import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
	createNativeCodeHighlighter,
	createNativeThemeCss,
	getValarStyleMap,
	nativeComponentHelpers,
	styleSource,
} from "../../../scripts/valar-style.ts";

const pkg = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = path.resolve(pkg, "../..");
const source = path.join(pkg, "src");
const output = path.join(pkg, "dist");
const map = getValarStyleMap(root);
const upstream = new Set([
	"button",
	"input",
	"checkbox",
	"select",
	"dialog",
	"calendar",
	"slider",
	"chart",
	"popover",
]);
const generated = new Map<string, string>();

const sourceFiles = fs
	.readdirSync(source, { recursive: true, withFileTypes: true })
	.filter((entry) => entry.isFile())
	.map((entry) => path.relative(source, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"))
	.sort();

for (const relative of sourceFiles) {
	const fullPath = path.join(source, relative);
	if (relative.endsWith(".md")) {
		generated.set(relative, fs.readFileSync(fullPath, "utf8"));
		continue;
	}
	if (!/\.tsx?$/.test(relative)) continue;
	const component = relative.includes("/") ? "" : path.parse(relative).name;
	const notice = upstream.has(component)
		? `// Adapted from shadcn-ui/ui apps/v4/registry/bases/radix/ui/${relative}\n// SHA 42f3bb63b46a69e52a24bd005cdc9ec15ba7a7b9; Copyright (c) 2023 shadcn; MIT (see LICENSE).\n`
		: "// Valar React adaptation. See NOTICE.md for source provenance.\n";
	const content = styleSource(fs.readFileSync(fullPath, "utf8"), map).replaceAll(
		"--bits-popover-",
		"--radix-popover-"
	);
	if (content.includes("@/") || /\bfrom\s+["'](?:svelte|bits-ui|\$lib)/.test(content)) {
		throw new Error(`Unresolved host/runtime dependency in ${relative}`);
	}
	generated.set(relative, notice + content);
}
generated.set("code-highlighter.ts", createNativeCodeHighlighter(root));
for (const helper of nativeComponentHelpers(root)) {
	generated.set(helper.react, helper.source);
}
generated.set("theme.css", createNativeThemeCss(root, ["./**/*.{ts,tsx}"]));

fs.mkdirSync(output, { recursive: true });
for (const [relative, content] of generated) {
	const file = path.join(output, relative);
	fs.mkdirSync(path.dirname(file), { recursive: true });
	if (fs.existsSync(file) && fs.readFileSync(file, "utf8") === content) continue;
	fs.writeFileSync(file, content);
}
for (const entry of fs.readdirSync(output, { recursive: true, withFileTypes: true })) {
	if (!entry.isFile()) continue;
	const fullPath = path.join(entry.parentPath, entry.name);
	const relative = path.relative(output, fullPath).split(path.sep).join("/");
	if (!generated.has(relative)) fs.rmSync(fullPath);
}
console.log(`[react-ui] Generated ${generated.size} self-contained native source/style files`);
