import { mkdirSync } from "node:fs";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";
import {
	getDefaultSettings,
	normalizeEffort,
	streamGradientOffset,
	tokenizeStreamText,
} from "./chat-data.ts";

// Unit checks on shared pure logic
expect(tokenizeStreamText("Hello   world\n\nNext line")).toEqual([
	{ type: "word", value: "Hello" },
	{ type: "word", value: "world" },
	{ type: "break", value: "\n\n" },
	{ type: "word", value: "Next" },
	{ type: "word", value: "line" },
]);
expect(streamGradientOffset(0)).toBe("0% 50%");
expect(streamGradientOffset(5)).toBe("100% 50%");
expect(streamGradientOffset(6)).toBe("80% 50%");
expect(normalizeEffort("high")).toBe("high");
expect(normalizeEffort("unknown")).toBe("medium");
expect(
	getDefaultSettings(
		[{ id: "m", label: "M", options: [{ value: "a", label: "A" }, { value: "b", label: "B" }] }],
		{ m: "b" },
	),
).toEqual({ m: "b" });

const browser = await chromium.launch({ executablePath: process.env.CHROME });
const captures = process.env.CAPTURES;
if (captures) mkdirSync(captures, { recursive: true });

const baseUrl = process.env.LABS_URL || "http://127.0.0.1:5238/";

try {
	for (const fw of ["svelte", "react", "vue"]) {
		for (const dark of [false, true]) {
			const page = await browser.newPage({
				viewport: { width: 1280, height: 860 },
				deviceScaleFactor: 2,
				reducedMotion: dark ? "reduce" : "no-preference",
			});
			const errors = [];
			page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
			page.on("response", (r) => {
				if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`);
				if (!r.url().startsWith("http://127.0.0.1") && !r.url().startsWith("data:")) {
					errors.push(`external request: ${r.url()}`);
				}
			});
			page.on("console", (m) => {
				if (m.type() === "error") errors.push(`console: ${m.text()}`);
			});

			const [source, target, reference] = [0, 1, 2].map((i) =>
				page.locator("iframe").nth(i).contentFrame(),
			);

			async function waitReady() {
				await expect(page.locator("article")).toHaveCount(3, { timeout: 12000 });
				await page.waitForFunction(
					() =>
						window.frames.length === 3 &&
						Array.from(window.frames).every(
							(f) => f.document?.documentElement?.dataset?.ready === "true",
						),
					{ timeout: 12000 },
				);
				expect(await source.locator("title").textContent()).toBe("Iconiq · React");
				expect(await target.locator("title").textContent()).toBe(
					`Valar · ${{ svelte: "Svelte", react: "React", vue: "Vue" }[fw]}`,
				);
				const sizes = await page.evaluate(() =>
					Array.from(frames, (f) => [
						f.innerWidth,
						f.document.documentElement.scrollWidth,
						f.document.documentElement.classList.contains("dark"),
					]),
				);
				for (const [w, sw, isDark] of sizes) {
					expect(sw).toBeLessThanOrEqual(w + 1);
					expect(isDark).toBe(dark);
				}
			}

			async function openDemo(slug) {
				await page.goto(`${baseUrl}?demo=${slug}`);
				await page.selectOption("#framework", fw);
				if (dark) {
					const pressed = await page.locator("#theme").getAttribute("aria-pressed");
					if (pressed !== "true") await page.click("#theme");
					await page.check("#compact");
				}
				await waitReady();
			}

			async function snap(name) {
				if (captures && fw === "svelte") {
					await page.screenshot({ path: `${captures}/${dark ? "dark" : "light"}-${name}.png` });
				}
			}

			// 1. ai-input
			await openDemo("ai-input");
			for (const pane of [source, target]) {
				const textarea = pane.getByRole("textbox", { name: "Message" });
				await textarea.fill("Check layout width");
				if (pane === target) {
					await textarea.dispatchEvent("keydown", { key: "Enter", isComposing: true });
					await textarea.dispatchEvent("keydown", { key: "Enter", keyCode: 229 });
					await expect(textarea).toHaveValue("Check layout width");
					await expect(pane.locator("body > ol")).not.toContainText("send");
				}
				await textarea.press("Enter");
				await expect(pane.locator("body > ol")).toContainText("send");
				await expect(pane.locator("body > ol li").filter({ hasText: "send" })).toHaveCount(1);
			}
			// Keyboard: Plus menu open, ArrowDown/Up, Home/End, submenu + Switch, Escape back & restore focus
			const plusTrigger = target.getByLabel("More options");
			await plusTrigger.focus();
			await plusTrigger.press("Enter");
			await expect(target.getByRole("menuitem", { name: /Upload file/ })).toBeFocused();
			await target.getByRole("menuitem", { name: /Upload file/ }).dispatchEvent("keydown", {
				key: "Escape", isComposing: true,
			});
			await expect(target.getByRole("menu")).toBeVisible();
			await page.keyboard.press("ArrowDown");
			await expect(target.getByRole("menuitem", { name: /Add image/ })).toBeFocused();
			await page.keyboard.press("End");
			const toolsBtn = target.locator('[data-submenu-trigger="tools"]');
			await expect(toolsBtn).toBeFocused();
			await page.keyboard.press("Home");
			await expect(target.getByRole("menuitem", { name: /Upload file/ })).toBeFocused();
			await page.keyboard.press("ArrowUp");
			await expect(toolsBtn).toBeFocused();
			await page.keyboard.press("ArrowRight");
			await expect(target.getByRole("button", { name: "Tools" })).toBeFocused();
			await page.keyboard.press("ArrowDown");
			const codeRunnerSwitch = target.getByRole("switch", { name: "Code runner" });
			await expect(codeRunnerSwitch).toBeFocused();
			await page.keyboard.press("Space");
			await expect(codeRunnerSwitch).toHaveAttribute("aria-checked", "true");
			await expect(target.locator("body > ol")).toContainText("code-exec");
			await page.keyboard.press("ArrowDown");
			await expect(target.getByRole("menuitem", { name: "Refine prompt" })).toBeFocused();
			await page.keyboard.press("Escape");
			await expect(toolsBtn).toBeFocused();
			await page.keyboard.press("Escape");
			await expect(target.locator('[role="menu"]')).toHaveCount(0);
			await expect(plusTrigger).toBeFocused();

			// Keyboard: Agent menu ArrowUp open, Home/End, Escape restore focus
			const agentTrigger = target.getByLabel("Select agent");
			await agentTrigger.focus();
			await agentTrigger.press("ArrowUp");
			await expect(target.getByRole("menuitemradio", { name: "Reviewer" })).toBeFocused();
			await page.keyboard.press("Home");
			await expect(target.getByRole("menuitemradio", { name: "Architect" })).toBeFocused();
			await page.keyboard.press("Escape");
			await expect(target.locator('[role="menu"]')).toHaveCount(0);
			await expect(agentTrigger).toBeFocused();

			// Keyboard: Settings menu inline submenu ArrowRight + Escape back + Escape close
			const settingsTrigger = target.getByLabel("Select settings");
			await settingsTrigger.focus();
			await settingsTrigger.press("Enter");
			await expect(target.getByRole("menuitem", { name: "New thread" })).toBeFocused();
			await page.keyboard.press("ArrowDown");
			const effortBtn = target.locator('[data-submenu-trigger="effort"]');
			await expect(effortBtn).toBeFocused();
			await page.keyboard.press("ArrowRight");
			await expect(target.getByRole("menuitemradio", { name: "Medium" })).toBeFocused();
			await page.keyboard.press("Escape");
			await expect(effortBtn).toBeFocused();
			await page.keyboard.press("Escape");
			await expect(target.locator('[role="menu"]')).toHaveCount(0);
			await expect(settingsTrigger).toBeFocused();

			// Verify textarea typing & arrow keys remain unaffected after menu keyboard use
			const targetTextarea = target.getByRole("textbox", { name: "Message" });
			await targetTextarea.click();
			await targetTextarea.type("Line1");
			await page.keyboard.press("Shift+Enter");
			await targetTextarea.type("Line2");
			await page.keyboard.press("ArrowUp");
			await page.keyboard.press("Home");
			await expect(targetTextarea).toHaveValue("Line1\nLine2");
			await targetTextarea.fill("");

			// Plus menu + submenu + toggle on target (pointer flow)
			await plusTrigger.click();
			await expect(target.locator("[data-slot='separator']")).toHaveCount(1);
			const webSearchSwitch = target.getByRole("switch", { name: "Web search" });
			const beforeWebSearch = await webSearchSwitch.getAttribute("aria-checked");
			await target.getByText("Web search").click();
			await expect(webSearchSwitch).toHaveAttribute(
				"aria-checked",
				beforeWebSearch === "true" ? "false" : "true",
			);
			await target.getByText("Tools").click();
			await target.getByRole("menuitem", { name: "Refine prompt" }).click();
			await expect(target.locator("body > ol")).toContainText("format-prompt");
			// Agent switch on target
			await agentTrigger.click();
			await target.getByRole("menuitemradio", { name: "Coder" }).click();
			await expect(target.locator("body > ol")).toContainText("Coder".toLowerCase());
			// Settings dropdown on target
			await settingsTrigger.click();
			await target.getByRole("button", { name: /Effort/ }).click();
			await target.getByRole("menuitemradio", { name: "High" }).click();
			await expect(target.locator("body > ol")).toContainText("high");
			// Ensure settings trigger never overlaps send button (including at 280px compact width)
			const settingsBox = await target.getByLabel("Select settings").boundingBox();
			const sendBox = await target.getByRole("button", { name: "Send message" }).boundingBox();
			expect(settingsBox && sendBox).toBeTruthy();
			expect([sendBox.width, sendBox.height]).toEqual([24, 24]);
			expect(settingsBox.x + settingsBox.width).toBeLessThanOrEqual(sendBox.x + 1);
			await snap("ai-input");

			// Minimal case
			await page.selectOption("#scenario", "minimal");
			await waitReady();
			await target.getByLabel("Add attachment").click();
			await expect(target.locator("body > ol")).toContainText("plus");

			// 2. message
			await openDemo("message");
			await expect(target.locator("[data-slot='message-group']")).toHaveCount(1);
			await expect(target.locator("[data-slot='message']")).toHaveCount(2);
			await expect(target.locator("[data-slot='bubble']")).toHaveCount(2);
			for (const pane of [source, target]) {
				await pane.getByRole("button", { name: "新增回复" }).click();
				await pane.getByRole("button", { name: "新增发送" }).click();
				await expect(pane.locator("body > ol")).toContainText("append");
			}
			await expect(target.locator("[data-slot='message']")).toHaveCount(4);
			await expect(reference.locator("[data-slot='message']")).toHaveCount(2);
			await snap("message");
			await page.selectOption("#scenario", "ghost");
			await waitReady();
			await expect(target.locator("[data-slot='bubble'][data-variant='ghost']")).toHaveCount(1);

			// 3. reasoning-steps
			await openDemo("reasoning-steps");
			await expect(target.locator("[data-slot='trace']")).toHaveCount(1);
			await expect(target.locator("[data-slot='trace-line']")).toHaveCount(1);
			await expect(target.locator(".vchat-rs-preview")).toContainText("Mapping semantic tokens");
			await expect(target.locator(".vchat-rs-panel").first()).toBeHidden();
			await target.locator(".vchat-rs-trigger").click();
			await expect(target.locator(".vchat-rs-item")).toHaveCount(2);
			await expect(target.locator("[data-slot='badge']")).toHaveCount(2);
			await target.getByRole("button", { name: "2 token checks" }).click();
			await expect(target.getByText("Surface: var(--card) / var(--muted)")).toBeVisible();
			await target.getByRole("button", { name: "推进步骤" }).click();
			await expect(target.locator(".vchat-rs-item")).toHaveCount(3);
			await snap("reasoning-steps");
			await page.selectOption("#scenario", "completed");
			await waitReady();
			await expect(target.getByText("4s")).toBeVisible();
			await expect(reference.locator("[data-slot='trace']")).toHaveCount(1);

			// 4. streaming-text
			await openDemo("streaming-text");
			await expect(target.locator("body > ol")).toContainText("complete", { timeout: 6000 });
			await target.getByRole("button", { name: "切换文案" }).click();
			await expect(target.locator("body > ol")).toContainText("switch");
			await expect(target.locator("body > ol li")).toHaveCount(3, { timeout: 6000 });
			await snap("streaming-text");
			await page.selectOption("#scenario", "multiline");
			await waitReady();
			await expect(target.locator("body > ol")).toContainText("complete", { timeout: 8000 });

			// 5. thinking-indicator
			await openDemo("thinking-indicator");
			await expect(source.locator("[role='status']")).toBeVisible();
			await expect(target.locator("[role='status']")).toBeVisible();
			await expect(reference.locator("[data-slot='spinner']")).toBeVisible();
			await target.getByRole("button", { name: "切换状态词" }).click();
			await expect(target.locator("body > ol")).toContainText("preset");
			await page.waitForTimeout(350);
			await snap("thinking-indicator");
			await page.selectOption("#scenario", "text-only");
			await waitReady();
			await expect(target.locator(".vchat-think-svg")).toHaveCount(0);

			expect(errors).toEqual([]);
			console.log(`PASS ${fw} ${dark ? "dark/280/reduce" : "light/wide"} (5/5 chat components)`);
			await page.close();
		}
	}
} finally {
	await browser.close();
}
