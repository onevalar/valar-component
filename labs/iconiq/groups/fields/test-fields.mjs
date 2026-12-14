import { mkdirSync } from "node:fs";
import {
	buildColorDetail,
	hsvToRgb,
	matchesFuzzyQuery,
	oklchToRgb,
	parseHex,
	rgbToHsl,
	rgbToHsv,
	rgbToOklch,
	sanitizeOtpDigits,
} from "./data.ts";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

// 1. Pure unit checks
expect(matchesFuzzyQuery("vue 3", "Vue 3.5", "Composition API")).toBe(true);
expect(matchesFuzzyQuery("svlt", "Svelte 5")).toBe(false);
expect(matchesFuzzyQuery("bitsui", "Bits UI")).toBe(true);
expect(sanitizeOtpDigits("12a-34b5678", 6)).toBe("123456");

const parsedBlue = parseHex("#3B82F6");
expect(parsedBlue).toEqual({ r: 59, g: 130, b: 246 });
const hsvBlue = rgbToHsv(parsedBlue);
const backRgb = hsvToRgb(hsvBlue);
expect(Math.abs(backRgb.r - 59)).toBeLessThanOrEqual(2);
expect(Math.abs(backRgb.g - 130)).toBeLessThanOrEqual(2);
expect(Math.abs(backRgb.b - 246)).toBeLessThanOrEqual(2);
const oklchBlue = rgbToOklch(parsedBlue);
const backOklchRgb = oklchToRgb(oklchBlue.l, oklchBlue.c, oklchBlue.h);
expect(Math.abs(backOklchRgb.r - 59)).toBeLessThanOrEqual(3);
expect(rgbToHsl(parsedBlue).h).toBeGreaterThan(200);
expect(buildColorDetail(parsedBlue, 50).hex).toBe("#3B82F680");

const BASE_URL = process.env.LABS_URL || "http://127.0.0.1:5238/";
const CAPTURES = process.env.CAPTURES;
if (CAPTURES) mkdirSync(CAPTURES, { recursive: true });

const SLUGS = [
	"autocomplete",
	"combobox",
	"select",
	"input",
	"input-otp",
	"color-picker",
	"command-palette",
];

const browser = await chromium.launch({ executablePath: process.env.CHROME });

async function waitReady(page, fw, dark) {
	await expect(page.locator("article header small").nth(0)).toHaveText("React 19.2.7", {
		timeout: 15000,
	});
	const expectedFw = { svelte: "Svelte 5.57.2", react: "React 19.2.3", vue: "Vue 3.5.45" }[fw];
	await expect(page.locator("article header small").nth(1)).toHaveText(expectedFw, {
		timeout: 15000,
	});
	await expect(page.locator("article header small").nth(2)).toHaveText(expectedFw, {
		timeout: 15000,
	});
	const metrics = await page.evaluate(() =>
		Array.from(document.querySelectorAll("iframe"), (f) => ({
			inner: f.contentWindow.innerWidth,
			scroll: f.contentDocument.documentElement.scrollWidth,
			dark: f.contentDocument.documentElement.classList.contains("dark"),
		}))
	);
	for (const [idx, m] of metrics.entries()) {
		expect(m.inner).toBe(metrics[0].inner);
		if (idx > 0 || !dark) {
			expect(m.scroll).toBeLessThanOrEqual(m.inner + 1);
		}
		expect(m.dark).toBe(dark);
	}
}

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
			page.on("console", (m) => {
				if (m.type() === "error") errors.push(`console: ${m.text()}`);
			});
			page.on("request", (req) => {
				const url = req.url();
				if (!url.startsWith("http://127.0.0.1:") && !url.startsWith("data:")) {
					errors.push(`external-request: ${url}`);
				}
			});
			page.on("response", (r) => {
				if (r.status() >= 400) errors.push(`http-${r.status()}: ${r.url()}`);
			});

			const [source, target, reference] = [0, 1, 2].map((i) =>
				page.locator("iframe").nth(i).contentFrame()
			);

			async function checkPopup(panel = target.locator(".vlf-popup")) {
				await expect(panel).toBeVisible();
				expect(await panel.evaluate((el) => el.getBoundingClientRect().bottom <=
					document.querySelector("body > ol").getBoundingClientRect().top)).toBe(true);
			}
			await page.goto(`${BASE_URL}?demo=autocomplete`);
			await page.selectOption("#framework", fw);
			if (dark) {
				await page.click("#theme");
				await page.check("#compact");
				await page.check("#reduce");
			}

			for (const slug of SLUGS) {
				await page.selectOption("#catalog", slug);
				await waitReady(page, fw, dark);

				if (CAPTURES && fw === "svelte") {
					await page.screenshot({
						path: `${CAPTURES}/${fw}-${dark ? "dark" : "light"}-${slug}.png`,
					});
				}

				if (slug === "autocomplete") {
					// Interact with target
					await expect(target.locator(".vlf-shell")).toHaveCSS("height", "32px");
					const tInput = target.locator('input[role="combobox"]');
					const tList = target.locator('[role="listbox"]');
					await tInput.click();
					await checkPopup();
					await tInput.fill("Token");
					await expect(target.locator('[role="option"]')).toHaveCount(3);

					// IME composition must not commit or close the list
					await tInput.dispatchEvent("keydown", { key: "Enter", isComposing: true });
					await tInput.dispatchEvent("keydown", { key: "Enter", keyCode: 229 });
					await expect(tInput).toHaveValue("Token");
					await expect(tList).toBeVisible();
					await expect(target.locator("body > ol")).not.toContainText("select");

					// Keyboard navigation and selection
					await tInput.press("ArrowDown");
					await tInput.press("Enter");
					await expect(tList).toHaveCount(0);
					await expect(target.locator("body > ol li").filter({ hasText: "select" })).toHaveCount(1);

					// Internal focus to clear button keeps list open; clicking an option still picks & closes
					await tInput.fill("Token");
					await expect(tList).toBeVisible();
					const clearBtn = target.locator('button[aria-label="清空输入"]');
					await tInput.press("Tab");
					await expect(clearBtn).toBeFocused();
					await expect(tList).toBeVisible();
					await target.locator('[role="option"]').first().click();
					await expect(tList).toHaveCount(0);
					await expect(target.locator("body > ol li").filter({ hasText: "select" })).toHaveCount(2);

					// Clear button keeps working and restores focus/open state
					await clearBtn.click();
					await expect(tInput).toHaveValue("");
					await expect(tList).toBeVisible();

					// Tabbing out of the component closes the list
					await tInput.press("Tab");
					await expect(tList).toHaveCount(0);
					await expect(tInput).toHaveAttribute("aria-expanded", "false");

					// Check original mounts & accepts typing
					const sInput = source.locator("input").first();
					await sInput.click();
					await sInput.fill("Token");
					await expect(source.locator("body > ol li")).not.toHaveCount(0);

					// Cases: disabled & empty
					if (!dark) {
						await page.selectOption("#scenario", "disabled");
						await waitReady(page, fw, dark);
						await expect(target.locator('input[role="combobox"]')).toBeDisabled();

						await page.selectOption("#scenario", "empty");
						await waitReady(page, fw, dark);
						await target.locator('input[role="combobox"]').click();
						await expect(target.locator(".vlf-empty")).toBeVisible();
					}
				} else if (slug === "combobox") {
					const tInput = target.locator('input[role="combobox"]');
					await expect(tInput).toHaveAttribute("data-slot", "input");
					await tInput.click();
					await checkPopup();
					await tInput.press("End");
					await expect(target.locator('[role="option"][data-active="true"]')).toContainText("Reka UI");
					await tInput.press("Home");
					await expect(target.locator('[role="option"][data-active="true"]')).toContainText("Svelte 5");
					await tInput.fill("vue");
					await tInput.dispatchEvent("keydown", { key: "Enter", isComposing: true });
					await expect(tInput).toHaveValue("vue");
					await tInput.press("Tab");
					await expect(target.getByRole("listbox")).toBeHidden();
					await expect(tInput).toHaveValue("Svelte 5");
					await tInput.fill("vue 3");
					await expect(target.locator('[role="option"]')).toHaveCount(1);
					await tInput.press("Enter");
					await expect(tInput).toHaveValue("Vue 3.5");
					await expect(target.locator("body > ol li").first()).toContainText("vue");
					await target.locator('button[aria-label="清除选择"]').click();
					await expect(tInput).toHaveValue("");

					// Original combobox clear/type
					await expect(source.locator("input").first()).toBeVisible();

					if (!dark) {
						await page.selectOption("#scenario", "disabled");
						await waitReady(page, fw, dark);
						await expect(target.locator('input[role="combobox"]')).toBeDisabled();
					}
				} else if (slug === "select") {
					const tBtn = target.getByRole("combobox");
					await tBtn.click();
					await checkPopup(target.getByRole("listbox"));
					await page.keyboard.press("ArrowDown");
					await page.keyboard.press("Enter");
					await expect(target.locator("body > ol li").first()).toContainText("medium");
					await expect(target.getByRole("listbox")).toBeHidden();
					await expect(tBtn).toBeFocused();
					await tBtn.press("Enter");
					await expect(target.getByRole("listbox")).toBeVisible();
					await page.keyboard.press("End");
					await page.keyboard.press("Escape");
					await expect(target.getByRole("listbox")).toBeHidden();
					await expect(tBtn).toBeFocused();
					await expect(tBtn).toContainText("Medium");
					await tBtn.press("Enter");
					await expect(target.locator('[role="option"][data-highlighted]')).toContainText("Medium");
					await page.keyboard.press("u");
					await expect(target.locator('[role="option"][data-highlighted]')).toContainText("Urgent");
					await page.keyboard.press("Enter");
					await expect(tBtn).toContainText("Urgent");

					// Original select trigger works
					await expect(source.locator("button").first()).toBeVisible();

					if (!dark) {
						await page.selectOption("#scenario", "disabled");
						await waitReady(page, fw, dark);
						await expect(tBtn).toBeDisabled();
						await page.selectOption("#scenario", "empty");
						await waitReady(page, fw, dark);
						await tBtn.click();
						await expect(target.getByRole("listbox")).toContainText("暂无可选项");
						await page.keyboard.press("Escape");
						await expect(tBtn).toBeFocused();
					}
				} else if (slug === "input") {
					const tInput = target.locator('input.vlf-input[data-slot="input"]');
					await tInput.click();
					await tInput.fill("hello-valar");
					await expect(target.locator("body > ol li").first()).toContainText("hello-valar");
					if (!dark) {
						await expect(target.locator(".vlf-caret")).toBeVisible();
					} else {
						await expect(target.locator(".vlf-caret")).toHaveCount(0);
					}
					await target.locator('button[aria-label="清空内容"]').click();
					await expect(tInput).toHaveValue("");

					if (!dark) {
						await page.selectOption("#scenario", "password");
						await waitReady(page, fw, dark);
						await expect(target.locator('input.vlf-input[data-slot="input"]')).toHaveAttribute(
							"type",
							"password"
						);
						await target.locator('button[aria-label="显示密码"]').click();
						await expect(target.locator('input.vlf-input[data-slot="input"]')).toHaveAttribute(
							"type",
							"text"
						);

						await page.selectOption("#scenario", "invalid");
						await waitReady(page, fw, dark);
						await expect(target.locator('input.vlf-input[data-slot="input"]')).toHaveAttribute(
							"aria-invalid",
							"true"
						);
						await expect(target.locator('[role="alert"]')).toBeVisible();
					}
				} else if (slug === "input-otp") {
					const slots = target.locator('[data-slot="input-otp-slot"]');
					const otpInput = target.locator('input[autocomplete="one-time-code"]');
					await expect(slots).toHaveCount(6);
					await otpInput.focus();
					await page.keyboard.type("481516");
					await expect(target.locator("body > ol li").first()).toContainText("481516");
					await expect(slots.nth(0)).toHaveText("4");
					await expect(slots.nth(5)).toHaveText("6");
					await otpInput.press("Backspace");
					await expect(slots.nth(5)).toHaveText("");

					if (!dark) {
						await page.selectOption("#scenario", "mask");
						await waitReady(page, fw, dark);
						const maskInput = target.locator('input[autocomplete="one-time-code"]');
						await maskInput.focus();
						await page.keyboard.type("12");
						await expect(target.locator('[data-slot="input-otp-slot"]').nth(0)).toHaveText("•");
						await expect(target.locator('[data-slot="input-otp-slot"]').nth(1)).toHaveText("•");

						await page.selectOption("#scenario", "invalid");
						await waitReady(page, fw, dark);
						await expect(target.locator('input[autocomplete="one-time-code"]')).toHaveAttribute(
							"aria-invalid",
							"true"
						);
						await expect(target.locator('[role="alert"]')).toBeVisible();

						await page.selectOption("#scenario", "disabled");
						await waitReady(page, fw, dark);
						await expect(target.locator('input[autocomplete="one-time-code"]')).toBeDisabled();
					}
				} else if (slug === "color-picker") {
					await expect(target.locator('input.vlf-cp-readout[data-slot="input"]')).toBeVisible();
					await target.locator('button[aria-label="选择颜色 #10B981"]').click();
					await expect(target.locator('input[type="hidden"][name="brand-color"]')).toHaveValue(
						"#10B981"
					);
					await expect(target.locator("body > ol li").first()).toContainText("#10B981");
					await target.locator("select.vlf-cp-format").selectOption("OKLCH");
					await expect(target.locator("input.vlf-cp-readout")).toHaveValue(/^oklch\(/);
					await target.locator('button[aria-label="屏幕吸管"]').click();

					if (!dark) {
						await page.selectOption("#scenario", "popover");
						await waitReady(page, fw, dark);
						const cpTrigger = target.locator("button.vlf-trigger");
						await cpTrigger.click();
						await expect(target.locator(".vlf-cp-panel")).toBeVisible();
						await checkPopup();
						if (CAPTURES && fw === "svelte") {
							await page.screenshot({ path: `${CAPTURES}/svelte-light-color-picker-popover.png` });
						}
						await page.keyboard.press("Escape");
						await expect(target.locator(".vlf-cp-panel")).toBeHidden();
						await expect(cpTrigger).toBeFocused();
					}
				} else if (slug === "command-palette") {
					await target.locator("button.vlf-trigger").click();
					await expect(target.locator('[role="dialog"]')).toBeVisible();
					const cmdInput = target.locator('[role="dialog"] input[role="combobox"]');
					await expect(cmdInput).toHaveAttribute("data-slot", "input");
					await expect(target.locator('[data-slot="kbd"]').first()).toBeVisible();
					const close = target.getByRole("button", { name: "关闭命令面板" });
					await expect(cmdInput).toBeFocused();
					await cmdInput.press("Shift+Tab");
					await expect(close).toBeFocused();
					await page.keyboard.press("Tab");
					await expect(cmdInput).toBeFocused();
					await cmdInput.dispatchEvent("keydown", { key: "Enter", isComposing: true });
					await cmdInput.dispatchEvent("keydown", { key: "Enter", keyCode: 229 });
					await expect(cmdInput).toBeFocused();
					await expect(target.locator("body > ol")).not.toContainText("select");
					await cmdInput.press("End");
					const selected = target.locator('[role="option"][aria-selected="true"]');
					await expect(selected).toContainText("前往项目总览");
					await expect(selected).toBeInViewport({ ratio: 0.99 });
					await cmdInput.press("Home");
					await expect(selected).toContainText("新建 Issue");
					await expect(selected).toBeInViewport({ ratio: 0.99 });
					// Disabled-only search must not mark disabled option selected or execute on Enter
					await cmdInput.fill("归档");
					await expect(target.locator('[role="option"][aria-disabled="true"]')).toHaveCount(1);
					await expect(target.locator('[role="option"][aria-selected="true"]')).toHaveCount(0);
					await cmdInput.press("Enter");
					await expect(target.locator('[role="dialog"]')).toBeVisible();
					await expect(target.locator("body > ol")).not.toContainText("archive-done");
					await cmdInput.fill("val");
					await expect(target.locator('[role="option"]', { hasText: "VAL-42" })).toBeVisible({
						timeout: 3000,
					});
					await cmdInput.fill("");
					await target.locator('[role="option"]', { hasText: "新建 Issue" }).click();
					await expect(target.locator('[role="dialog"]')).toHaveCount(0);
					await expect(target.locator("body > ol")).toContainText("new-issue");

					// Reopen via keyboard shortcut & check Recent group
					await target.locator("button.vlf-trigger").press("Control+k");
					await expect(target.locator('[role="group"][aria-label="最近使用"]')).toBeVisible();
					await expect(target.locator('[role="option"]', { hasText: "新建 Issue" })).toHaveCount(1);
					if (CAPTURES && fw === "svelte" && !dark) {
						await page.waitForTimeout(200);
						await page.screenshot({ path: `${CAPTURES}/svelte-light-command-palette-open.png` });
					}
					await cmdInput.press("Tab");
					await expect(close).toBeFocused();
					await page.keyboard.press("Escape");
					await expect(target.locator('[role="dialog"]')).toHaveCount(0);
					await expect(target.locator("button.vlf-trigger")).toBeFocused();
					await page.keyboard.press("Control+k");
					await expect(cmdInput).toBeFocused();
					await cmdInput.press("Enter");
					await expect(target.locator("body > ol li").filter({ hasText: "select" })).toHaveCount(2);
				}

				// Verify reference pane rendered non-empty content
				const refTextLen = await reference.locator("main").evaluate((el) => el.childElementCount);
				expect(refTextLen).toBeGreaterThan(0);

				console.log(`PASS ${fw} ${dark ? "dark/280/reduce" : "light/wide"} ${slug}`);
			}

			expect(errors).toEqual([]);
			await page.close();
		}
	}
	console.log("ALL 42 MATRIX CHECKS PASSED");
} finally {
	await browser.close();
}
