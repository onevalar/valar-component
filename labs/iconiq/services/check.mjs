import { randomBytes } from "node:crypto";
import { mkdtempSync, rmSync, writeFileSync, existsSync, symlinkSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import {
	chromium,
	expect,
} from "../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

async function bundle(name, entry) {
	const root = resolve(import.meta.dirname, "..", name);
	const modules = resolve(root, "node_modules");
	if (!existsSync(modules))
		symlinkSync(
			resolve(
				root,
				"../../../apps",
				name === "svelte" ? "framework-comparison" : `${name}-preview`,
				"node_modules"
			),
			modules,
			"dir"
		);
	const require = createRequire(resolve(root, "index.html"));
	const load = (id) => import(require.resolve(id));
	const { build } = await load("vite");
	const plugins = [(await load("@tailwindcss/vite")).default()];
	if (name === "svelte")
		plugins.push((await load("@sveltejs/vite-plugin-svelte")).svelte({ configFile: false }));
	if (name === "vue") plugins.push((await load("@vitejs/plugin-vue")).default());
	const { output } = await build({
		root,
		plugins,
		configFile: false,
		logLevel: "error",
		esbuild: { jsx: "automatic" },
		build: { write: false, rollupOptions: { input: resolve(root, entry) } },
	});
	return output;
}

async function check(browser, name, entry, dir) {
	const assets = await bundle(name, entry);
	const data = randomBytes(65539);
	const path = resolve(dir, "retry.bin");
	writeFileSync(path, data);
	const uploads = [];
	const offsets = [];
	const bytes = Buffer.from("第一段 🌱  第二段\n结束");
	const split = Buffer.byteLength("第一段 ") + 2;
	let started = false,
		cancelled = false,
		stream,
		pending;
	const server = createServer((req, res) => {
		const url = new URL(req.url, "http://localhost");
		if (url.pathname === "/upload" && req.method === "POST") {
			if (!started) {
				req.once("data", () => {
					started = true;
					pending = req;
					req.pause();
				});
				req.on("aborted", () => {
					cancelled = true;
				});
				return;
			}
			const chunks = [];
			req.on("data", (chunk) => chunks.push(chunk));
			req.on("end", () => {
				uploads.push(Buffer.concat(chunks));
				res.writeHead(uploads.length === 1 ? 503 : 204).end();
			});
			return;
		}
		if (url.pathname === "/stream") {
			const offset = Number(url.searchParams.get("offset"));
			offsets.push(offset);
			res.writeHead(200, {
				"Content-Type": "text/plain; charset=utf-8",
				"Cache-Control": "no-store",
				"X-Content-Type-Options": "nosniff",
			});
			stream = res;
			if (offset === 0) res.write(bytes.subarray(0, split));
			else res.end(bytes.subarray(offset));
			return;
		}
		if (req.url === "/") {
			res.setHeader("Content-Type", "text/html; charset=utf-8");
			return res.end(
				`<!doctype html><link rel="stylesheet" href="/${assets.find((a) => a.fileName.endsWith(".css")).fileName}"><main></main><output></output><button data-stream>开始</button><section></section><script type="module" src="/${assets.find((a) => a.isEntry).fileName}"></script>`
			);
		}
		const asset = assets.find((a) => a.fileName === url.pathname.slice(1));
		if (!asset) return res.writeHead(404).end();
		res.setHeader("Content-Type", asset.type === "chunk" ? "text/javascript" : "text/css");
		res.end(asset.code ?? asset.source);
	});
	const page = await browser.newPage();
	const errors = [];
	page.on("pageerror", (e) => errors.push(e.message));
	try {
		await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
		await page.goto(`http://127.0.0.1:${server.address().port}/`);
		const input = page.locator("input[type=file]");
		await input.setInputFiles(resolve(dir, "cancel.bin"), { timeout: 5000 });
		await expect.poll(() => started).toBe(true);
		await page.getByRole("button", { name: /Remove cancel/ }).click({ timeout: 5000 });
		pending.resume();
		await expect.poll(() => cancelled).toBe(true);
		await input.setInputFiles(path);
		const retry = page.getByRole("button", { name: /Retry upload/ });
		await expect(retry).toBeVisible();
		await expect(page.locator("output")).toBeEmpty();
		await retry.click();
		await expect(page.locator("output")).toHaveText("✓");
		expect(uploads.map((body) => body.equals(data))).toEqual([true, true]);
		const button = page.locator("[data-stream]");
		const text = page.locator("section .vchat-stream-root");
		await button.click();
		await expect.poll(() => text.textContent()).toBe("第一段 ");
		// Leave the decoder halfway through 二 when the socket closes.
		stream.write(bytes.subarray(split, 20));
		await expect.poll(() => text.textContent()).toBe("第一段 🌱  第");
		stream.destroy();
		await expect(button).toHaveText("中断，继续");
		await expect(text).toHaveText("第一段 🌱  第");
		await button.click();
		await expect(button).toHaveText("已完成");
		await expect.poll(() => text.textContent()).toBe(bytes.toString());
		await expect(text).toBeVisible();
		if (process.env.CAPTURES)
			await text.screenshot({ path: resolve(process.env.CAPTURES, `${name}.png`) });
		expect(offsets).toEqual([0, 20]);
		expect(errors).toEqual([]);
		console.log(
			name,
			"PASS",
			uploads.map((b) => b.length),
			offsets
		);
	} catch (error) {
		console.error(name, uploads.length, await page.locator("body").innerText());
		throw error;
	} finally {
		if (errors.length) console.error(errors);
		await page.close();
		server.closeAllConnections();
		server.close();
	}
}

const browser = await chromium.launch({ executablePath: process.env.CHROME });
const dir = mkdtempSync(resolve(import.meta.dirname, "services-"));
try {
	writeFileSync(resolve(dir, "cancel.bin"), Buffer.alloc(16 * 1024 * 1024));
	for (const [name, entry] of Object.entries({
		svelte: "services.svelte.ts",
		react: "services.tsx",
		vue: "services.ts",
	}))
		await check(browser, name, entry, dir);
} finally {
	rmSync(dir, { recursive: true, force: true });
	await browser.close();
}
