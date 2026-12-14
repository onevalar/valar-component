import { readFileSync } from "node:fs";
import {
	chromium,
	expect,
} from "../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

const url = process.env.LABS_URL || "http://127.0.0.1:5238/";
const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const upstream = read("./original/registry.json")
	.items.filter((i) => i.type === "registry:ui")
	.map((i) => i.name);
const catalog = {
	toolbar: {
		source: "selectiontoolbar",
		sources: ["selectiontoolbar", "b-selection-toolbar", "r-selection-toolbar"],
	},
	wheel: { source: "wheel-picker", sources: ["wheel-picker"] },
	digits: { source: "rolling-digits", sources: ["rolling-digits"] },
	...read("./dist/catalog.json"),
};
const sources = Object.values(catalog).flatMap((c) => c.sources);
expect(sources.sort()).toEqual(upstream.sort());
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const failures = [];
async function run(framework) {
	const page = await browser.newPage({
		viewport: { width: 1280, height: 900 },
		deviceScaleFactor: 2,
	});
	let current = "index";
	const fail = (message) => failures.push(`${framework} ${current}: ${message}`);
	page.on("pageerror", (e) => fail(e.message));
	page.on("console", (m) => {
		if (m.type() === "error") fail(m.text().slice(0, 180));
	});
	page.on("response", (r) => {
		if (r.status() >= 400) fail(`${r.status()} ${r.url()}`);
	});
	page.on("request", (r) => {
		if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== new URL(url).origin)
			fail("external request: " + r.url().split("?")[0]);
	});
	await page.goto(url);
	await expect(page.locator("#catalog option")).toHaveCount(Object.keys(catalog).length);
	await page.selectOption("#framework", framework);
	let count = 0;
	async function inspect(slug, tag) {
		current = `${slug}/${tag}`;
		try {
			await page.waitForFunction(() => !document.querySelector("form button").disabled, null, {
				timeout: 6500,
			});
			await page.evaluate(() =>
				Promise.all(
					[...document.querySelectorAll("iframe")].map((f) =>
						f.contentDocument.fonts.ready.then(() => true)
					)
				)
			);
			await page.evaluate(
				() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
			);
			const panes = await page.evaluate(() =>
				[...document.querySelectorAll("iframe")].map((f) => {
					const doc = f.contentDocument,
						root = doc.documentElement;
					return {
						path: new URL(f.src).pathname,
						ready: root.dataset.ready,
						overflow: root.scrollWidth - root.clientWidth,
						vertical: root.scrollHeight - root.clientHeight,
						populated: !!doc.querySelector("main > *"),
						dark: root.classList.contains("dark"),
					};
				})
			);
			for (const [i, p] of panes.entries()) {
				if (
					p.path !== `/${i ? framework : "original"}/index.html` ||
					p.ready !== "true" ||
					!p.populated ||
					p.overflow > 1 ||
					(i === 1 && p.vertical > 1) ||
					p.dark !== (tag === "dark")
				)
					fail(`pane ${i}: ${JSON.stringify(p)}`);
			}
			if (process.env.CAPTURES)
				await page.screenshot({ path: `${process.env.CAPTURES}/${framework}-${slug}-${tag}.png` });
			count++;
		} catch (error) {
			fail(error.message.slice(0, 200));
		}
	}
	for (const dark of [false, true]) {
		if (dark) {
			await page.emulateMedia({ reducedMotion: "reduce" });
			await page.click("#theme");
			await page.check("#compact");
		}
		for (const [slug, item] of Object.entries(catalog)) {
			current = slug;
			await page.selectOption("#catalog", slug);
			await inspect(slug, dark ? "dark" : "light");
			if (!dark && framework === "svelte") {
				for (const variant of item.sources.filter((n) => n !== (item.source || slug))) {
					await page.selectOption("#source", variant);
					await inspect(slug, variant);
				}
			}
		}
		console.log(framework, dark ? "dark narrow reduced" : "light", count, "cumulative examples");
	}
	await page.close();
}
try {
	await Promise.all(["svelte", "react", "vue"].map(run));
} finally {
	await browser.close();
}
if (failures.length) {
	console.error([...new Set(failures)].join("\n"));
	process.exitCode = 1;
}
