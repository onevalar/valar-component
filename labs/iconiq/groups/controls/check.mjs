import { mkdirSync } from "node:fs";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";
import {
	buildCheckboxSections,
	checkboxGroupOptions,
	formatSliderValue,
	getOrderedCheckboxValues,
	getValidRadioSelection,
	radioOptions,
	ratingKey,
	sliderValueToPercent,
	snapSliderRange,
	snapSliderValue,
} from "./data.ts";

// Pure helper unit assertions
expect(buildCheckboxSections(checkboxGroupOptions).map((s) => s.label)).toEqual([
	"通知",
	"合规",
	"研发",
]);
expect(getOrderedCheckboxValues(checkboxGroupOptions, ["mentions", "alerts"])).toEqual([
	"alerts",
	"mentions",
]);
expect(getValidRadioSelection(radioOptions, "missing")).toBe("standard");
expect(getValidRadioSelection(radioOptions, "realtime")).toBe("realtime");
expect(snapSliderValue(43, 0, 100, 5)).toBe(45);
expect(snapSliderValue(120, 0, 100, 5)).toBe(100);
expect(snapSliderRange([80, 20], 0, 100, 5)).toEqual([20, 80]);
expect(sliderValueToPercent(50, 0, 100)).toBe(50);
expect(formatSliderValue([25, 75], true, 0, (n) => `${n}%`)).toBe("25% – 75%");
expect(ratingKey({ key: "Backspace", shiftKey: false, metaKey: false }, 4, 5)).toBe(0);
expect(ratingKey({ key: "Delete", shiftKey: false, metaKey: false }, 4, 5)).toBe(0);
expect(ratingKey({ key: "0", shiftKey: false, metaKey: false }, 4, 5)).toBe(0);
expect(ratingKey({ key: "4", shiftKey: false, metaKey: false }, 1, 5)).toBe(4);
expect(ratingKey({ key: "9", shiftKey: false, metaKey: false }, 1, 5)).toBeUndefined();

const browser = await chromium.launch({ executablePath: process.env.CHROME });
const captures = process.env.CAPTURES;
if (captures) mkdirSync(captures, { recursive: true });
const baseUrl = process.env.LABS_URL || "http://127.0.0.1:5238/";

const slugs = [
	"checkbox",
	"checkbox-group",
	"radiogroup",
	"switch",
	"toggle",
	"togglegroup",
	"slider",
	"rating",
];

try {
	for (const fw of ["svelte", "react", "vue"]) {
		for (const dark of [false, true]) {
			const page = await browser.newPage({
				viewport: { width: 1280, height: 830 },
				deviceScaleFactor: 2,
				reducedMotion: dark ? "reduce" : "no-preference",
			});
			const errors = [];
			page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
			page.on("response", (r) => {
				if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`);
			});
			page.on("console", (m) => {
				if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
			});

			const [source, target, reference] = [0, 1, 2].map((i) =>
				page.locator("iframe").nth(i).contentFrame(),
			);

			const waitReady = async () => {
				await expect(page.locator("article header small").nth(0)).toHaveText("React 19.2.7", {
					timeout: 12000,
				});
				await expect(page.locator("article header small").nth(1)).not.toHaveText("载入中…", {
					timeout: 12000,
				});
				await expect(page.locator("article header small").nth(2)).not.toHaveText("载入中…", {
					timeout: 12000,
				});
				const sizes = await page.evaluate(() =>
					Array.from(frames, (f) => [
						f.innerWidth,
						f.document.documentElement.scrollWidth,
						f.document.documentElement.classList.contains("dark"),
					]),
				);
				for (const size of sizes) {
					expect(size[1]).toBeLessThanOrEqual(size[0] + 1);
					expect(size[2]).toBe(dark);
				}
			};

			const openDemo = async (slug, scenario = "default") => {
				await page.goto(`${baseUrl}?demo=${slug}`);
				await page.selectOption("#framework", fw);
				if (dark) {
					const pressed = await page.locator("#theme").getAttribute("aria-pressed");
					if (pressed !== "true") await page.click("#theme");
					await page.check("#compact");
					await page.check("#reduce");
				}
				if (scenario !== "default") {
					await page.selectOption("#scenario", scenario);
				}
				await waitReady();
			};

			const snap = async (name) => {
				if (captures && fw === "svelte") {
					await page.screenshot({
						path: `${captures}/${dark ? "dark" : "light"}-${name}.png`,
					});
				}
			};

			// 1. checkbox (official Valar Checkbox + Label)
			await openDemo("checkbox");
			await source.locator("label").click();
			await expect(source.locator("body > ol li").first()).toContainText("开启");
			const cb = target.locator('[data-slot="checkbox"]');
			await expect(cb).toHaveAttribute("role", "checkbox");
			await target.locator(".vc-checkbox-fx label").click();
			await expect(cb).toHaveAttribute("aria-checked", "true");
			await expect(target.locator(".vc-checkbox-fx")).toHaveAttribute("data-checked", "true");
			await expect(target.locator("body > ol li").first()).toContainText("开启");
			await cb.focus();
			await cb.press("Space");
			await expect(cb).toHaveAttribute("aria-checked", "false");
			await cb.press("Space");
			await expect(cb).toHaveAttribute("aria-checked", "true");
			await reference.locator("label").click();
			await expect(reference.locator("body > ol li").first()).toContainText("开启");
			await snap("checkbox");

			await openDemo("checkbox", "checked");
			await expect(target.locator('[data-slot="checkbox"]')).toHaveAttribute("aria-checked", "true");
			await expect(target.locator(".vc-checkbox-fx")).toHaveAttribute("data-checked", "true");

			// 2. checkbox-group
			await openDemo("checkbox-group");
			expect(await target.locator("html").evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0);
			const auditRow = target.locator("button.vc-cbg-row", { hasText: "安全审计" });
			await expect(auditRow).toBeDisabled();
			await expect(auditRow).toHaveAttribute("aria-describedby", /.+/);
			await expect(target.locator(".vc-cbg-section[role='group']")).toHaveCount(3);
			await expect(target.locator(".vc-cbg-reason")).toContainText("企业版策略强制开启");
			await target.locator("button.vc-cbg-row", { hasText: "每日摘要" }).click();
			await expect(target.locator("button.vc-cbg-row", { hasText: "每日摘要" })).toHaveAttribute(
				"aria-checked",
				"true",
			);
			await expect(target.locator("body > ol li").first()).toContainText("digest");
			await source.locator("button", { hasText: "每日摘要" }).click();
			await expect(source.locator("body > ol li").first()).toContainText("digest");
			await snap("checkbox-group");

			await openDemo("checkbox-group", "collapsed");
			await expect(target.locator("button.vc-cbg-row")).toHaveCount(3);
			await expect(target.locator("button.vc-cbg-more")).toHaveAttribute("aria-expanded", "false");
			await target.locator("button.vc-cbg-more").click();
			await expect(target.locator("button.vc-cbg-more")).toHaveAttribute("aria-expanded", "true");
			await expect(target.locator("button.vc-cbg-row")).toHaveCount(5);

			await openDemo("checkbox-group", "empty");
			await expect(target.locator(".vc-empty")).toContainText("暂无可选项");

			// 3. radiogroup (official Valar RadioGroup + RadioGroupItem + sliding pill)
			await openDemo("radiogroup");
			await expect(target.locator('[data-slot="radio-group"]')).toHaveCount(1);
			await expect(target.locator('[data-slot="radio-group-item"]')).toHaveCount(3);
			await target.locator(".vc-rg-item", { hasText: "实时协同" }).click();
			await expect(target.locator("body > ol li").first()).toContainText("realtime");
			await expect(target.locator('[data-slot="radio-group-item"]').nth(1)).toHaveAttribute(
				"aria-checked",
				"true",
			);
			await target.locator('[data-slot="radio-group-item"]').nth(1).focus();
			await target.locator('[data-slot="radio-group-item"]').nth(1).press("ArrowDown");
			await expect(target.locator("body > ol li").first()).toContainText("manual");
			await target.locator('[data-slot="radio-group-item"]').nth(2).press("Home");
			await expect(target.locator("body > ol li").first()).toContainText("standard");
			await target.locator('[data-slot="radio-group-item"]').nth(0).press("End");
			await expect(target.locator("body > ol li").first()).toContainText("manual");
			await target.locator('[data-slot="radio-group-item"]').nth(2).press("Home");
			await expect(target.locator("body > ol li").first()).toContainText("standard");
			await source.locator("label", { hasText: "实时协同" }).click();
			await expect(source.locator("body > ol li").first()).toContainText("realtime");
			await snap("radiogroup");

			await openDemo("radiogroup", "second");
			await expect(target.locator(".vc-rg-item").nth(1)).toHaveAttribute("data-selected", "true");
			await expect(target.locator('[data-slot="radio-group-item"]').nth(1)).toHaveAttribute(
				"aria-checked",
				"true",
			);

			await openDemo("radiogroup", "empty");
			await expect(target.locator(".vc-empty")).toContainText("暂无可选项");

			// 4. switch (official Valar Switch + Label)
			await openDemo("switch");
			const track = target.getByRole("switch");
			await expect(track).toHaveCSS("width", "30px");
			await expect(track).toHaveCSS("height", "20px");
			await expect(target.locator(".vc-stage button")).toHaveCount(1);
			const thumb = track.locator('[data-slot="switch-thumb"]');
			await expect(thumb).toHaveCSS("width", "14px");
			const inset = () =>
				thumb.evaluate(
					(el) => el.getBoundingClientRect().left - el.parentElement.getBoundingClientRect().left,
				);
			expect(await inset()).toBe(3);
			await target.locator("button[role='switch']").click();
			await expect(target.locator("button[role='switch']")).toHaveAttribute("aria-checked", "true");
			await expect.poll(inset).toBe(13);
			await page.click("#theme");
			await expect(track).toHaveAttribute("aria-checked", "true");
			await expect(target.locator("ol li")).toHaveCount(1);
			await page.click("#theme");
			await target.locator("label").click();
			await expect(target.locator("button[role='switch']")).toHaveAttribute("aria-checked", "false");
			await track.press("Space");
			await expect(track).toHaveAttribute("aria-checked", "true");
			await expect(target.locator("ol li")).toHaveCount(3);
			await source.locator("button[role='switch']").click();
			await expect(source.locator("button[role='switch']")).toHaveAttribute("aria-checked", "true");
			await snap("switch");

			await openDemo("switch", "disabled");
			await expect(target.locator("button[role='switch']")).toBeDisabled();
			await openDemo("switch", "left");
			await page.check("#rtl");
			await waitReady();
			await expect.poll(inset).toBe(13);
			await target.locator("label").click();
			await expect.poll(inset).toBe(3);

			// 5. toggle (official Valar Toggle)
			await openDemo("toggle");
			const toggleBtn = target.locator('[data-slot="toggle"].vc-toggle-fx');
			await toggleBtn.click();
			await expect(toggleBtn).toHaveAttribute("aria-pressed", "true");
			await expect(toggleBtn).toHaveAttribute("data-state", "on");
			await source.locator("button[data-slot='toggle']").click();
			await expect(source.locator("button[data-slot='toggle']")).toHaveAttribute(
				"aria-pressed",
				"true",
			);
			await snap("toggle");

			await openDemo("toggle", "outline");
			await expect(target.locator('[data-slot="toggle"].vc-toggle-fx')).toHaveAttribute(
				"data-variant",
				"outline",
			);
			await openDemo("toggle", "disabled");
			await expect(target.locator('[data-slot="toggle"].vc-toggle-fx')).toBeDisabled();

			// 6. togglegroup (official Valar ToggleGroup + ToggleGroupItem)
			await openDemo("togglegroup");
			await expect(target.locator('[data-slot="toggle-group"]')).toHaveCount(1);
			const tgItems = target.locator('[data-slot="toggle-group-item"].vc-toggle-fx');
			await tgItems.filter({ hasText: "I" }).click();
			await expect(tgItems.filter({ hasText: "B" })).toHaveAttribute("data-state", "on");
			await expect(tgItems.filter({ hasText: "I" })).toHaveAttribute("data-state", "on");
			await tgItems.filter({ hasText: "I" }).press("ArrowRight");
			await expect(tgItems.filter({ hasText: "U" })).toBeFocused();
			await source.locator("button[data-slot='toggle-group-item']", { hasText: "I" }).click();
			await expect(source.locator("body > ol li").first()).toContainText("italic");
			await snap("togglegroup");

			await openDemo("togglegroup", "single");
			await tgItems.filter({ hasText: "I" }).click();
			await expect(tgItems.filter({ hasText: "B" })).toHaveAttribute("data-state", "off");
			await expect(tgItems.filter({ hasText: "I" })).toHaveAttribute("data-state", "on");

			await openDemo("togglegroup", "vertical");
			await expect(target.locator('[data-slot="toggle-group"]')).toHaveAttribute(
				"data-orientation",
				"vertical",
			);

			await openDemo("togglegroup", "disabled");
			await expect(tgItems.first()).toBeDisabled();

			// 7. slider (official Valar Slider)
			await openDemo("slider");
			await expect(target.locator('[data-slot="slider"]')).toHaveCount(1);
			await expect(target.locator('[data-slot="slider-thumb"]')).toHaveCount(1);
			await target.getByRole("button", { name: "100%", exact: true }).click();
			await expect(target.locator(".vc-slider-value")).toHaveText("100%");
			await expect(target.locator("input[name='volume']")).toHaveValue("100");
			const singleThumb = target.locator('[data-slot="slider-thumb"]').first();
			await singleThumb.focus();
			await singleThumb.press("ArrowLeft");
			await expect(target.locator(".vc-slider-value")).toHaveText("95%");
			await source.getByRole("button", { name: "100%", exact: true }).click();
			await expect(source.locator("body > ol li").first()).toContainText("100");
			await snap("slider");

			await openDemo("slider", "range");
			await expect(target.locator('[data-slot="slider-thumb"]')).toHaveCount(2);
			await target.getByRole("button", { name: "0%", exact: true }).click();
			await expect(target.locator(".vc-slider-value")).toHaveText("0% – 75%");
			await expect(target.locator("input[name='budget[0]']")).toHaveValue("0");
			await expect(target.locator("input[name='budget[1]']")).toHaveValue("75");
			await snap("slider-range");

			await openDemo("slider", "disabled");
			await expect(target.getByRole("button", { name: "100%", exact: true })).toBeDisabled();

			await openDemo("slider", "invalid");
			await expect(target.locator('[data-slot="slider"]')).toHaveAttribute("aria-invalid", "true");
			await expect(target.locator(".vc-slider-error")).toContainText("音量低于推荐阈值");

			// 8. rating
			await openDemo("rating");
			await target.locator("button.vc-rating-btn").nth(4).click();
			await expect(target.locator(".vc-rating-caption")).toContainText("5 / 5");
			await target.locator("button.vc-rating-btn").nth(4).click();
			await expect(target.locator(".vc-rating-caption")).toContainText("0 / 5");
			const lit = target.locator('.vc-rating-btn[data-active="true"]');
			await expect(lit).toHaveCount(0);
			await target.getByRole("radio").nth(3).hover();
			await expect(lit).toHaveCount(4);
			await target.locator("button.vc-rating-btn").nth(0).focus();
			await target.locator("button.vc-rating-btn").nth(0).press("ArrowRight");
			await expect(target.locator(".vc-rating-caption")).toContainText("2 / 5");
			await expect(lit).toHaveCount(2);
			await expect(target.getByRole("radio").nth(1)).toBeFocused();
			await target.locator("button.vc-rating-btn").nth(1).press("ArrowLeft");
			await expect(target.locator(".vc-rating-caption")).toContainText("1 / 5");
			await target.locator("button.vc-rating-btn").nth(0).press("Shift+ArrowRight");
			await expect(target.locator(".vc-rating-caption")).toContainText("5 / 5");
			const changes = await target.locator("ol li").count();
			await page.keyboard.press("End");
			await expect(target.locator("ol li")).toHaveCount(changes);
			await page.keyboard.press("Home");
			await expect(lit).toHaveCount(1);
			await page.keyboard.press("ArrowUp");
			await expect(lit).toHaveCount(2);
			await page.keyboard.press("End");
			await expect(lit).toHaveCount(5);
			// New keyboard clear & direct number jump assertions
			await page.keyboard.press("Backspace");
			await expect(target.locator(".vc-rating-caption")).toContainText("0 / 5");
			await expect(lit).toHaveCount(0);
			await expect(target.getByRole("radio").nth(0)).toBeFocused();
			await page.keyboard.press("4");
			await expect(target.locator(".vc-rating-caption")).toContainText("4 / 5");
			await expect(lit).toHaveCount(4);
			await expect(target.getByRole("radio").nth(3)).toBeFocused();
			await page.keyboard.press("End");
			await expect(lit).toHaveCount(5);

			await source.locator("button[role='radio']").nth(4).click();
			await expect(source.locator(".vc-rating-caption")).toContainText("5 / 5");
			await snap("rating");
			await page.check("#rtl");
			await waitReady();
			await target.getByRole("radio").nth(2).press("ArrowLeft");
			await expect(lit).toHaveCount(4);

			await openDemo("rating", "readonly");
			await expect(target.locator(".vc-rating")).toHaveAttribute("aria-readonly", "true");
			await expect(target.locator("button.vc-rating-btn").first()).toBeDisabled();

			expect(errors).toEqual([]);
			await page.close();
			console.log(`PASS: ${fw} ${dark ? "dark/compact/reduce" : "light/wide"} (${slugs.length} demos)`);
		}
	}

	// Extra RTL check on slider across all 3 frameworks
	for (const fw of ["svelte", "react", "vue"]) {
		const rtlPage = await browser.newPage({
			viewport: { width: 1280, height: 830 },
			deviceScaleFactor: 2,
		});
		await rtlPage.goto(`${baseUrl}?demo=slider`);
		await rtlPage.selectOption("#framework", fw);
		await rtlPage.check("#rtl");
		const rtlTarget = rtlPage.locator("iframe").nth(1).contentFrame();
		await expect(rtlPage.locator("article header small").nth(1)).not.toHaveText("载入中…", {
			timeout: 12000,
		});
		const rtlThumb = rtlTarget.locator('[data-slot="slider-thumb"]').first();
		await rtlThumb.focus();
		await rtlThumb.press("ArrowLeft");
		await expect(rtlTarget.locator(".vc-slider-value")).toHaveText("45%");
		await rtlPage.close();
		console.log(`PASS: RTL slider ArrowLeft increments in RTL (${fw})`);
	}
} finally {
	await browser.close();
}
