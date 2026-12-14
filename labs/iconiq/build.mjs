import {
	copyFileSync,
	existsSync,
	mkdirSync,
	symlinkSync,
	readdirSync,
	readFileSync,
	writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";

process.chdir(import.meta.dirname);
mkdirSync("dist", { recursive: true });
copyFileSync("original/LICENSE", "dist/Iconiq-MIT.txt");
const catalog = {};
const upstream = JSON.parse(readFileSync("original/registry.json", "utf8")).items;
const families = Object.groupBy(
	upstream.filter((item) => item.type === "registry:ui").map((item) => item.name),
	(name) =>
		name
			.replace(/^[br]-/, "")
			.replace("radio-group", "radiogroup")
			.replace("selection-toolbar", "selectiontoolbar")
);
for (const file of readdirSync("groups").filter((f) => f.endsWith(".json"))) {
	const group = file.slice(0, -5);
	const items = JSON.parse(readFileSync(`groups/${file}`, "utf8"));
	for (const [slug, item] of Object.entries(items)) {
		if (Object.hasOwn(catalog, slug)) throw new Error(`Duplicate ${slug}`);
		const sources = families[slug];
		if (!sources?.includes(item.source || slug))
			throw new Error(`Unexpected source for ${slug}: ${item.source}`);
		catalog[slug] = { ...item, group, sources };
	}
}
writeFileSync("dist/catalog.json", JSON.stringify(catalog));
for (const name of ["original", "svelte", "react", "vue"]) {
	if (process.argv[2] && process.argv[2] !== name) continue;
	const root = resolve(name);
	const preview = name === "svelte" ? "framework-comparison" : `${name}-preview`;
	if (name !== "original" && !existsSync(`${root}/node_modules`)) {
		symlinkSync(resolve("../../apps", preview, "node_modules"), `${root}/node_modules`, "dir");
	}
	const require = createRequire(`${root}/index.html`);
	const load = (id) => import(require.resolve(id));
	const { build } = await load("vite");
	const plugins = [(await load("@tailwindcss/vite")).default()];
	if (name === "svelte")
		plugins.push((await load("@sveltejs/vite-plugin-svelte")).svelte({ configFile: false }));
	if (name === "vue") plugins.push((await load("@vitejs/plugin-vue")).default());
	await build({
		root,
		plugins,
		configFile: false,
		base: "./",
		...(["original", "react"].includes(name) ? { esbuild: { jsx: "automatic" } } : {}),
		resolve: {
			alias: {
				"@/components/ui": resolve(root, "registry"),
				"@": root,
				"next/navigation": resolve("original/navigation.ts"),
				"next/image": resolve("original/image.tsx"),
			},
			dedupe: ["react", "react-dom", "svelte", "vue"],
		},
		build: {
			outDir: resolve("dist", name),
			license: { fileName: "licenses.txt" },
			emptyOutDir: true,
		},
	});
}
if (!process.argv[2] || process.argv[2] === "svelte") {
	const entry = readFileSync("dist/svelte/index.html", "utf8");
	const css = entry.match(/href="\.\/(assets\/[^"/]+\.css)"/);
	if (!css) throw new Error("Missing comparison theme");
	writeFileSync(
		"dist/index.html",
		readFileSync("index.html", "utf8").replace("./svelte/style.css", `./svelte/${css[1]}`)
	);
}
