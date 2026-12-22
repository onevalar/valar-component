import assert from "node:assert/strict";
import path from "node:path";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import {
	copyFileSync,
	cpSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	readdirSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { chromium, expect } from "@playwright/test";
import { DEFAULT_PRESET_CONFIG, encodePreset } from "@valar/svelte-cli/preset";
import { names as effects } from "../src/lib/features/workbench/effects/fixtures.js";

const docs = fileURLToPath(new URL("..", import.meta.url));
const root = path.resolve(docs, "..");
// A number before the tarball filename must not be mistaken for its package version.
const temp = mkdtempSync(path.join(tmpdir(), "valar-consumer-2026-"));
const app = path.join(temp, "app");
const env = {
	...process.env,
	CI: "true",
	REGISTRY_URL: (process.env.REGISTRY_URL ?? "http://127.0.0.1:5186/registry").replace(/\/$/, ""),
};
function run(command: string, args: string[], cwd = app) {
	execFileSync(command, args, { cwd, env, stdio: "inherit", timeout: 120_000 });
}
let server: ReturnType<typeof spawn> | undefined;
try {
	const tarballs = ["@valar/svelte-cli", "@valar/svelte-primitives"].map((name) => {
		run("pnpm", ["--filter", name, "pack", "--pack-destination", temp], root);
		const prefix = `${name.slice(1).replace("/", "-")}-`;
		const file = readdirSync(temp).find((file) => file.startsWith(prefix) && file.endsWith(".tgz"));
		assert.ok(file, `No tarball produced for ${name}`);
		return path.join(temp, file);
	});
	run(
		path.join(root, "sv-addons/registry/node_modules/.bin/sv"),
		["create", app, "--types", "ts", "--template", "minimal", "--no-add-ons", "--no-install"],
		temp
	);
	const packagePath = path.join(app, "package.json");
	const pkg = JSON.parse(readFileSync(packagePath, "utf8"));
	// Use the supported pnpm version rather than the version chosen by the scaffold.
	pkg.packageManager = JSON.parse(
		readFileSync(path.join(root, "package.json"), "utf8")
	).packageManager;
	for (const dependency of [
		"svelte",
		"@sveltejs/kit",
		"@sveltejs/vite-plugin-svelte",
		"vite",
		"svelte-check",
		"typescript",
		"tailwindcss",
		"@tailwindcss/vite",
		"@internationalized/date",
		"@fontsource-variable/inter",
	]) {
		pkg.devDependencies[dependency] = JSON.parse(
			readFileSync(path.join(docs, "node_modules", dependency, "package.json"), "utf8")
		).version;
	}
	pkg.devDependencies["bits-ui"] = "2.20.0";
	pkg.devDependencies["@types/node"] = JSON.parse(
		readFileSync(path.join(root, "node_modules/@types/node/package.json"), "utf8")
	).version;
	writeFileSync(packagePath, JSON.stringify(pkg));
	copyFileSync(
		path.join(docs, "e2e/fixtures/pnpm-workspace.yaml"),
		path.join(app, "pnpm-workspace.yaml")
	);
	mkdirSync(path.join(app, "patches"));
	for (const patch of ["bits-ui@2.20.0.patch", "svelte-toolbelt@0.10.6.patch"]) {
		copyFileSync(path.join(root, "patches", patch), path.join(app, "patches", patch));
	}
	for (const id of ["01", "02"]) {
		copyFileSync(
			path.join(docs, `static/avatars/${id}.png`),
			path.join(app, `static/avatar-${id}.png`)
		);
	}
	writeFileSync(path.join(app, "src/app.css"), '@import "tailwindcss";\n');
	writeFileSync(
		path.join(app, "src/routes/+layout.svelte"),
		'<script>import "../app.css"; let { children } = $props();</script>{@render children()}'
	);
	writeFileSync(
		path.join(app, "vite.config.ts"),
		'import { sveltekit } from "@sveltejs/kit/vite"; import adapter from "@sveltejs/adapter-auto"; import tailwindcss from "@tailwindcss/vite"; import { defineConfig } from "vite"; export default defineConfig({plugins: [tailwindcss(), sveltekit({adapter: adapter()})]});'
	);
	// Both packages are private. Questionnaire's declared dependency must stay on the tarball.
	run("pnpm", ["add", "-D", ...tarballs]);
	const cli = path.join(app, "node_modules/.bin/valar-svelte");
	run(cli, [
		"init",
		"--preset",
		encodePreset(DEFAULT_PRESET_CONFIG),
		"--css",
		"src/app.css",
		"--lib-alias",
		"$lib",
		"--components-alias",
		"$lib/components",
		"--utils-alias",
		"$lib/utils",
		"--hooks-alias",
		"$lib/hooks",
		"--ui-alias",
		"$lib/components/ui",
		"--reinstall",
		"--no-deps-install",
	]);
	// Inline tuner exports are version backups, not installable registry items. Use a real
	// registry item to exercise local JSON resolution relative to --cwd, not the caller.
	const itemUrl = new URL("styles/valar/questionnaire.json", `${env.REGISTRY_URL}/`);
	const itemResponse = await fetch(itemUrl);
	assert.ok(itemResponse.ok, `Failed to fetch ${itemUrl}: HTTP ${itemResponse.status}`);
	writeFileSync(path.join(app, "questionnaire.json"), await itemResponse.text());
	run(
		cli,
		[
			"add",
			"accordion",
			"avatar",
			"checkbox",
			"collapsible",
			"label",
			"radio-group",
			"separator",
			"switch",
			"tabs",
			"toggle",
			"number-field",
			"number-display",
			"rating",
			"wheel-picker",
			"autocomplete",
			"file-tree",
			"contribution-graph",
			"tags-input",
			"stepper",
			"slider",
			...effects,
			"questionnaire.json",
			"--cwd",
			app,
			"--yes",
		],
		temp
	);
	const { devDependencies } = JSON.parse(readFileSync(packagePath, "utf8"));
	for (const name of ["@valar/svelte-cli", "@valar/svelte-primitives"]) {
		assert.match(devDependencies[name], /^file:.*\.tgz$/, `${name} must use a local tarball`);
	}
	writeFileSync(
		path.join(app, "src/routes/+page.svelte"),
		readFileSync(path.join(docs, "e2e/fixtures/consumer.svelte"))
	);
	// Compile the same workbench against the installed registry, without workspace aliases.
	const studio = path.join(docs, "src/lib/features/workbench/effects");
	const route = path.join(app, "src/routes/effects");
	mkdirSync(route);
	mkdirSync(path.join(route, "capture"));
	writeFileSync(
		path.join(route, "capture/+page.svelte"),
		`
		<script lang="ts">
			import { onMount } from "svelte";
			import { snapshot } from "$lib/components/ui/distortion-waves/index.js";
			let sample: HTMLDivElement;
			onMount(async () => {
				const { canvas } = await snapshot(sample, {width:32, height:32, scale:1, background:"black"});
				sample.after(canvas);
			});
		</script>
		<div bind:this={sample} style="width:32px;height:32px;box-sizing:border-box;background:black;border:0 solid white;border-left-width:1px"></div>
	`
	);
	mkdirSync(path.join(app, "static/avatars"), { recursive: true });
	copyFileSync(path.join(docs, "static/avatars/02.png"), path.join(app, "static/avatars/02.png"));
	cpSync(path.join(docs, "static/effect-images"), path.join(app, "static/effect-images"), {
		recursive: true,
	});
	for (const file of readdirSync(studio)) {
		const source = readFileSync(path.join(studio, file), "utf8");
		writeFileSync(
			path.join(route, file),
			source.replaceAll("../../../registry/ui/", "$lib/components/ui/")
		);
	}
	writeFileSync(
		path.join(route, "+page.svelte"),
		readFileSync(path.join(docs, "src/routes/effects/+page.svelte"), "utf8").replaceAll(
			"$lib/features/workbench/effects/",
			"./"
		)
	);
	// Design rules travel with the installed components (indexed in AGENTS.md) and are enforced by `lint`.
	const agents = readFileSync(path.join(app, "AGENTS.md"), "utf8");
	assert.match(
		agents,
		/<!-- valar-svelte:rules:start -->[\s\S]*`button`（Button 设计规范）：`src\/lib\/components\/ui\/button\/RULES\.md`[\s\S]*<!-- valar-svelte:rules:end -->/
	);
	assert.ok(readFileSync(path.join(app, "src/lib/components/ui/button/RULES.md"), "utf8"));
	// The generated app CSS carries the global tokens; components opt in to motion tiers.
	const appCss = readFileSync(path.join(app, "src/app.css"), "utf8");
	assert.match(appCss, /--motion-duration-fast: 100ms;/);
	assert.match(appCss, /--border-width: 1px;/);
	assert.doesNotMatch(appCss, /--motion-duration-fast: var\(/);
	run(cli, ["lint"]);
	const violation = path.join(app, "src/routes/violation.svelte");
	writeFileSync(violation, '<p class="text-blue-500">x</p>');
	const lint = spawnSync(cli, ["lint"], { cwd: app, env, encoding: "utf8", timeout: 60_000 });
	assert.equal(lint.status, 1, lint.stderr);
	assert.match(lint.stdout, /violation\.svelte:1.*valar\/semantic-color/);
	rmSync(violation);
	copyFileSync(
		path.join(docs, "e2e/fixtures/consumer-types.ts"),
		path.join(app, "src/lib/consumer-types.ts")
	);
	writeFileSync(
		path.join(app, "tsconfig.json"),
		JSON.stringify({
			extends: "./.svelte-kit/tsconfig.json",
			compilerOptions: {
				allowJs: true,
				checkJs: true,
				esModuleInterop: true,
				resolveJsonModule: true,
				skipLibCheck: false,
				strict: true,
				moduleResolution: "bundler",
				types: ["node"],
			},
		})
	);
	run("pnpm", ["check"]);
	run("pnpm", ["build"]);
	server = spawn(
		process.execPath,
		[
			path.join(app, "node_modules/vite/bin/vite.js"),
			"preview",
			"--host",
			"127.0.0.1",
			"--port",
			"5199",
			"--strictPort",
		],
		{ cwd: app, env, stdio: "inherit" }
	);
	let ready = false;
	for (let attempt = 0; attempt < 80; attempt++) {
		try {
			ready = (await fetch("http://127.0.0.1:5199")).ok;
		} catch {
			/* Wait for the test server. */
		}
		if (ready) break;
		await new Promise((resolve) => setTimeout(resolve, 250));
	}
	assert.ok(ready, "consumer preview did not start");
	const browser = await chromium.launch({
		executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
	});
	try {
		const page = await browser.newPage();
		const pageErrors: Error[] = [];
		page.on("pageerror", (error) => pageErrors.push(error));
		// A zero-width solid border must not turn into a white outline during the wave.
		await page.goto("http://127.0.0.1:5199/effects/capture");
		const edges = await page.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
			const ctx = canvas.getContext("2d")!;
			return [
				[0, 16],
				[1, 16],
				[16, 0],
				[16, 31],
				[31, 16],
			].map(([x, y]) => ctx.getImageData(x, y, 1, 1).data[0]);
		});
		assert.deepEqual(edges, [255, 0, 0, 0, 0]);
		await page.goto("http://127.0.0.1:5199/effects", { waitUntil: "networkidle" });
		await expect(page.locator("[data-effect]")).toHaveCount(8);
		await expect(page.locator("[data-beam]")).toHaveCount(4);
		await expect(page.locator(".fx-prompt")).toHaveCSS("width", "376px");
		await page.locator(".fx-prompt").click();
		await expect(page.locator("[data-beam][data-active]")).toHaveCount(0);
		for (const name of effects) {
			await page.locator(`[data-effect="${name}"]`).click();
			await expect(page.locator(".fx-stage > :not(style)").first()).toBeVisible();
			if (name === "thinking-orbs") {
				await expect(page.locator(".fx-orbs canvas")).toHaveCount(9);
				await expect(page.locator(".fx-orbs canvas").first()).toHaveCSS("width", "56px");
			}
			if (name === "liquid-gooey") {
				await page.getByRole("button", { name: "Open menu" }).click();
				await expect(page.getByRole("button", { name: "Add image" })).toBeEnabled();
				await page.getByRole("button", { name: "Close menu" }).click();
				await page.getByRole("slider", { name: "Demo slider" }).press("End");
				await expect(page.locator(".controls output")).toHaveText("100%");
			}
			if (name === "voice-glow") await expect(page.locator("[data-voice-look]")).toHaveCount(2);
			if (name === "voice-ring") await expect(page.locator(".fx-stage canvas")).toHaveCount(4);
			if (name === "img-fx") {
				await expect(page.locator(".image-gen-root")).toHaveCount(3);
				await expect(page.locator(".image-gen-root").first()).toHaveCSS("width", "320px");
			}
			const slider = page.locator(".controls").getByRole("slider");
			await page.locator(".controls select").selectOption({ index: name === "img-fx" ? 2 : 1 });
			await slider.press("Home");
			await expect(page.locator(".controls output")).toHaveText("0%");
			if (name === "img-fx") {
				await expect(page.locator('[data-preset="pixels-mechanic"]')).toBeVisible();
			}
			if (name === "metal-fx") {
				const painted = () =>
					page.locator(".mx-chat .metal-fx-canvas").evaluate((canvas: HTMLCanvasElement) => {
						const pixels = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height);
						return pixels.data.some((value, i) => i % 4 === 3 && value > 0);
					});
				await expect.poll(painted).toBe(false);
				await slider.press("End");
				await expect.poll(painted).toBe(true);
			}
		}
		await page.locator("select").selectOption({ index: 0 });
		await expect(page.locator("[data-distortion-wave]")).toHaveCSS("height", "447px");
		await page.getByRole("button", { name: "Confirm" }).click();
		await expect(page.locator('[data-dw-layer="revealed"]')).toHaveCSS("opacity", "1");
		await page.getByRole("button", { name: "Done" }).click();
		await expect(page.locator('[data-dw-layer="revealed"]')).toHaveCSS("opacity", "0");
		assert.deepEqual(pageErrors, []);
		console.log("PASS installed effects, variant updates, zero values and transition");
		await page.goto("http://127.0.0.1:5199", { waitUntil: "networkidle" });
		const prefs = page.getByRole("form", { name: "Plan preferences" });
		await prefs.locator('label[for="plan-name"]').click();
		await expect(prefs.getByRole("textbox", { name: "Plan name" })).toBeFocused();
		await expect(prefs.getByRole("separator")).toHaveCount(1);
		await expect(prefs.getByRole("separator")).toHaveCSS("height", "0.5px");
		await expect(prefs.locator('[data-slot="separator"][data-orientation="vertical"]')).toHaveCSS(
			"width",
			"0.5px"
		);
		const individual = prefs.getByRole("radio", { name: "Individual" });
		await expect(individual).toBeChecked();
		await individual.press("ArrowDown");
		await expect(prefs.getByRole("radio", { name: "Team" })).toBeChecked();
		await expect
			.poll(() => prefs.evaluate((node) => new FormData(node as HTMLFormElement).get("plan")))
			.toEqual("team");
		const details = page.getByRole("button", { name: "Plan details" });
		await details.press("Enter");
		await expect(page.getByText("Includes reporting")).toBeVisible();
		await details.press("Space");
		await expect(page.getByText("Includes reporting")).toBeHidden();
		await expect(details).toBeFocused();
		const shipping = page.getByRole("button", { name: "Shipping time" });
		const returns = page.getByRole("button", { name: "Returns window" });
		await expect(shipping).toHaveAttribute("aria-expanded", "true");
		await shipping.press("ArrowDown");
		await expect(returns).toBeFocused();
		await returns.press("Enter");
		await expect(page.getByText("Thirty days")).toBeVisible();
		await expect(shipping).toHaveAttribute("aria-expanded", "false");
		const tabs = page.getByRole("tablist", { name: "Preferences tabs" });
		const general = tabs.getByRole("tab", { name: "General" });
		const notifications = tabs.getByRole("tab", { name: "Notifications" });
		await general.press("ArrowRight");
		await expect(notifications).toBeFocused();
		await expect(general).toHaveAttribute("aria-selected", "true");
		await notifications.press("Space");
		const mute = page
			.getByRole("tabpanel", { name: "Notifications" })
			.getByRole("button", { name: "Mute notifications" });
		await expect(mute).toHaveAttribute("aria-pressed", "false");
		await mute.press("Enter");
		await expect(mute).toHaveAttribute("aria-pressed", "true");
		const choices = page.getByRole("form", { name: "Delivery options" });
		const email = choices.getByRole("checkbox", { name: "Email" });
		const push = choices.getByRole("checkbox", { name: "Push" });
		const alerts = choices.getByRole("switch", { name: "Alerts" });
		const values = () => choices.evaluate((node) => [...new FormData(node as HTMLFormElement)]);
		await expect(email).toBeChecked();
		await expect(email).toHaveCSS("width", "14px");
		await expect(alerts).toHaveCSS("width", "30px");
		await push.press("Space");
		await alerts.press("Enter");
		await expect.poll(values).toEqual([
			["channels", "email"],
			["channels", "push"],
			["alerts", "yes"],
		]);
		await choices.getByRole("button", { name: "Reset delivery options" }).click();
		await expect.poll(values).toEqual([
			["channels", "email"],
			["alerts", "yes"],
		]);
		const avatarGroup = page.getByRole("group", { name: "Avatar source changes", exact: true });
		const avatar = avatarGroup.locator('[data-slot="avatar"]');
		const image = avatar.locator('[data-slot="avatar-image"]');
		const fallback = avatar.locator('[data-slot="avatar-fallback"]');
		const originalRoot = await avatar.elementHandle();
		const originalImage = await image.elementHandle();
		for (const [button, status] of [
			[null, "loaded"],
			["Break avatar", "error"],
			["Restore avatar", "loaded"],
			["Clear avatar", "error"],
			["Restore avatar", "loaded"],
		] as const) {
			if (button) await avatarGroup.getByRole("button", { name: button, exact: true }).click();
			await expect(avatar).toHaveAttribute("data-status", status);
			await expect(image).toHaveAttribute("data-status", status);
			await expect(fallback).toHaveAttribute("data-status", status);
			if (status === "loaded") {
				await expect(image).toBeVisible();
				await expect
					.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
					.toBeGreaterThan(0);
				await expect(fallback).toBeHidden();
			} else {
				await expect(image).toBeHidden();
				await expect(image).toHaveJSProperty("naturalWidth", 0);
				await expect(fallback).toBeVisible();
			}
			assert.equal(
				await avatar.evaluate((node, original) => node === original, originalRoot),
				true
			);
			assert.equal(
				await image.evaluate((node, original) => node === original, originalImage),
				true
			);
		}
		const amount = page.getByRole("spinbutton", { name: "Amount", exact: true });
		await amount.fill("1.2");
		await expect(amount).toHaveValue("1.2");
		await page.getByRole("button", { name: "Reset", exact: true }).click();
		await expect(amount).toHaveValue("0.3");
		await page.getByRole("button", { name: "Reset", exact: true }).click();
		await expect(amount).toHaveValue("0.3");
		await page.getByRole("textbox", { name: "Tags", exact: true }).fill("Valar");
		await page.getByRole("textbox", { name: "Tags", exact: true }).press("Enter");
		assert.equal(await page.locator("output").textContent(), "");
		await page.getByRole("textbox", { name: "Tags", exact: true }).press("Enter");
		await page.waitForFunction(() =>
			document.querySelector("output")?.textContent?.includes("Valar")
		);
		assert.deepEqual(JSON.parse((await page.locator("output").textContent())!), [
			["amount", "0.3"],
			["tags", "Svelte"],
			["tags", "Valar"],
		]);
		await expect(page.getByRole("slider", { name: "Volume", exact: true })).toHaveCount(1);
		const stepper = page.getByRole("group", { name: "Checkout", exact: true });
		await expect(stepper.getByRole("region", { name: "First", exact: true })).toBeVisible();
		await stepper.getByRole("button", { name: "Next", exact: true }).click();
		await expect(stepper.getByRole("region", { name: "Last", exact: true })).toBeVisible();
		const choice = page.getByRole("radio", { name: "Svelte", exact: true });
		await choice.check();
		await expect(choice).toBeChecked();
		const samples = page.getByRole("region", { name: "Component samples" });
		await expect(samples.locator("[data-slot=number-display] .sr-only")).toHaveText("1,000");
		await samples.getByRole("radio").first().press("4");
		await expect(samples.getByRole("radio", { name: "4 / 5" })).toBeChecked();
		await samples.getByRole("listbox").press("End");
		await expect(samples.getByRole("option", { selected: true })).toHaveText("Tuesday");
		const tag = samples.getByRole("combobox");
		await tag.fill("Custom tag");
		await tag.press("Escape");
		await expect(tag).toHaveValue("Custom tag");
		const resetSamples = samples.getByRole("button", { name: "Reset samples" });
		await samples.locator("form").evaluate((form) => {
			form.addEventListener("reset", (event) => event.preventDefault(), { once: true });
		});
		await resetSamples.click();
		await page.evaluate(() => new Promise<void>((resolve) => setTimeout(resolve)));
		await expect(tag).toHaveValue("Custom tag");
		await expect(samples.getByRole("option", { selected: true })).toHaveText("Tuesday");
		await expect(samples.getByRole("radio", { name: "4 / 5" })).toBeChecked();
		await resetSamples.click();
		await expect(tag).toHaveValue("");
		await expect(samples.getByRole("option", { selected: true })).toHaveText("Monday");
		await expect(samples.getByRole("radio", { checked: true })).toHaveCount(0);
		await samples.getByRole("treeitem").first().press("ArrowRight");
		await expect(samples.getByRole("treeitem")).toHaveCount(2);
		await expect(samples.getByRole("gridcell")).toHaveCount(3);
		// The fixture explicitly opts in to the motion tiers.
		assert.deepEqual(
			await page.locator("output").evaluate((node) => {
				const style = getComputedStyle(node);
				return [style.transitionDuration, style.transitionTimingFunction, style.borderTopWidth];
			}),
			["0.1s", "cubic-bezier(0.4, 0, 0.2, 1)", "1px"]
		);
		assert.deepEqual(pageErrors, []);
		console.log(
			"PASS independent CLI/primitives tarballs, named and local JSON registry installs, lint, strict check/build, form/disclosure controls, same-instance Avatar, Slider/Stepper/Questionnaire and CSS tokens"
		);
	} finally {
		await browser.close();
	}
} finally {
	if (server && server.exitCode === null) {
		const exited = new Promise((resolve) => server!.once("exit", resolve));
		server.kill("SIGTERM");
		await exited;
	}
	rmSync(temp, { recursive: true, force: true });
}
