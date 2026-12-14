import { mkdirSync } from "node:fs";
import {
	buildBreadcrumbJsonLd,
	collapseBreadcrumbs,
	getCoverDiameter,
	nextEnabledIndex,
} from "./data.ts";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

// Unit checks on pure helpers
expect(getCoverDiameter(100, 40, 0, 0)).toBe(Math.ceil(2 * Math.hypot(100, 40)));
expect(
	nextEnabledIndex([{ disabled: false }, { disabled: true }, { disabled: false }], 0, 1),
).toBe(2);
expect(
	collapseBreadcrumbs(["a", "b", "c", "d", "e"], 3),
).toEqual({ leading: ["a"], collapsed: ["b", "c", "d"], trailing: ["e"] });
expect(JSON.parse(buildBreadcrumbJsonLd([{ id: "a", label: "A" }, { id: "b", label: "B" }]))).toMatchObject({
	"@type": "BreadcrumbList",
});

const browser = await chromium.launch({ executablePath: process.env.CHROME });
const captures = process.env.CAPTURES;
if (captures) mkdirSync(captures, { recursive: true });
const baseUrl = process.env.LABS_URL || "http://127.0.0.1:5238/";

try {
	for (const fw of ["svelte", "react", "vue"]) {
		const page = await browser.newPage({
			viewport: { width: 1280, height: 830 },
			deviceScaleFactor: 2,
		});
		const errors = [];
		page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
		page.on("response", (r) => {
			if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`);
		});
		page.on("console", (m) => {
			if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
		});

		const openDemo = async (slug, { dark = false, compact = false, rtl = false, reduce = false, scenario = "default" } = {}) => {
			await page.goto(`${baseUrl}?demo=${slug}`);
			await page.locator("#framework").selectOption(fw);
			const isDark = await page.locator("html").evaluate((el) => el.classList.contains("dark"));
			if (isDark !== dark) await page.locator("#theme").click();
			await page.locator("#compact").setChecked(compact);
			await page.locator("#rtl").setChecked(rtl);
			await page.locator("#reduce").setChecked(reduce);
			if (scenario !== "default") {
				await page.locator("#scenario").selectOption(scenario);
			}
			await expect(page.locator("form button")).toBeEnabled({ timeout: 12000 });
			const frames = [0, 1, 2].map((i) => page.locator("iframe").nth(i).contentFrame());
			for (const f of frames) {
				const overflow = await f.locator("body").evaluate((el) => el.scrollWidth - el.clientWidth);
				expect(overflow, `${fw}/${slug}/${scenario} overflow`).toBeLessThanOrEqual(2);
			}
			return frames;
		};

		// 1. button
		{
			const [orig, adapted, ref] = await openDemo("button");
			const primary = { name: "新建任务" };
			await expect(adapted.locator('.act-btn[data-slot="button"]')).toHaveCount(4);
			expect((await adapted.getByRole("button", primary).boundingBox()).height).toBe(
				(await ref.getByRole("button", primary).boundingBox()).height
			);
			await orig.getByRole("button", { name: "新建任务" }).click();
			await expect(orig.locator("body > ol")).toContainText("primary");
			await adapted.getByRole("button", { name: "新建任务" }).click();
			await expect(adapted.locator("body > ol")).toContainText("primary");
			const saveBtn = adapted.getByRole("button", { name: "保存" });
			const beforeW = (await saveBtn.boundingBox()).width;
			await saveBtn.click();
			await expect(adapted.getByRole("button", { name: "已保存草稿" })).toBeVisible();
			await page.waitForTimeout(300);
			const afterW = (await adapted.getByRole("button", { name: "已保存草稿" }).boundingBox()).width;
			expect(afterW).toBeGreaterThan(beforeW);
			await ref.getByRole("button", { name: "新建任务" }).click();
			await expect(ref.locator("body > ol")).toContainText("primary");
			if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/button-light.png` });

			const [, adaptedDis] = await openDemo("button", { scenario: "disabled" });
			await expect(adaptedDis.getByRole("button", { name: "新建任务" })).toBeDisabled();
			const [, adaptedVar] = await openDemo("button", { scenario: "variants" });
			await expect(adaptedVar.getByRole("button", { name: "destructive" })).toBeVisible();
		}

		// 2. button-group
		{
			const [orig, adapted] = await openDemo("button-group");
			await orig.getByRole("radio", { name: "按季" }).click();
			await expect(orig.locator("body > ol")).toContainText("quarter");
			const qRadio = adapted.getByRole("radio", { name: "按季" });
			await qRadio.click();
			await expect(qRadio).toHaveAttribute("aria-checked", "true");
			await expect(adapted.locator('input[name="period"]')).toHaveValue("quarter");
			await qRadio.press("ArrowLeft");
			await expect(adapted.getByRole("radio", { name: "按周" })).toHaveAttribute("aria-checked", "true");
			await adapted.getByRole("button", { name: "复制" }).click();
			await expect(adapted.locator('[data-slot="button-group"]')).toHaveCount(1);
			await expect(adapted.locator('[data-slot="button-group-text"]')).toHaveCount(1);
			await expect(adapted.locator("body > ol")).toContainText("copy");
			if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/button-group-light.png` });

			const [, adaptedVert] = await openDemo("button-group", { scenario: "vertical", dark: true, compact: true, reduce: true });
			await expect(adaptedVert.getByRole("radiogroup")).toHaveAttribute("aria-orientation", "vertical");
			if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/button-group-dark-compact.png` });
		}

		// 3. flux-button
		{
			const [, adapted] = await openDemo("flux-button");
			const btn = adapted.locator('.act-flux-btn[data-slot="button"]');
			await btn.click();
			await expect(btn).toHaveAttribute("aria-busy", "true");
			await expect(btn).toHaveAttribute("data-phase", "success", { timeout: 2000 });
			await expect(btn).toHaveAttribute("data-phase", "idle", { timeout: 2500 });
			await expect(adapted.locator("body > ol")).toContainText("success");

			const [, adaptedErr] = await openDemo("flux-button", { scenario: "error" });
			const errBtn = adaptedErr.locator(".act-flux-btn");
			await errBtn.click();
			await expect(adaptedErr.locator("body > ol")).toContainText("模拟失败", { timeout: 2000 });
			await expect(errBtn).toHaveAttribute("data-phase", "idle", { timeout: 2000 });
		}

		// 4. radial-button
		{
			const [orig, adapted] = await openDemo("radial-button");
			await orig.getByRole("button", { name: "立即体验" }).click();
			await expect(orig.locator("body > ol")).toContainText("radial");
			const btn = adapted.getByRole("button", { name: "立即体验" });
			await expect(btn).toHaveAttribute("data-slot", "button");
			await btn.hover();
			await expect(btn).toHaveAttribute("data-fill", "true");
			await btn.click();
			await expect(adapted.locator("body > ol")).toContainText("radial");

			const [, adaptedLoad] = await openDemo("radial-button", { scenario: "loading" });
			const loadBtn = adaptedLoad.getByRole("button", { name: "加载中…" });
			await expect(loadBtn).toBeDisabled();
			await expect(loadBtn).toHaveAttribute("aria-busy", "true");
		}

		// 5. icon-bar
		{
			const [orig, adapted] = await openDemo("icon-bar");
			await orig.getByRole("button", { name: "搜索" }).click();
			await expect(orig.locator("body > ol")).toContainText("search");
			const searchBtn = adapted.getByRole("button", { name: "搜索" });
			await expect(adapted.locator('.act-iconbar-item[data-slot="toggle"]')).toHaveCount(4);
			await searchBtn.click();
			await expect(searchBtn).toHaveAttribute("aria-pressed", "true");
			await expect(searchBtn).toHaveAttribute("aria-expanded", "true");
			await searchBtn.click();
			await expect(searchBtn).toHaveAttribute("aria-pressed", "false");
			if (captures && fw === "react") await page.screenshot({ path: `${captures}/icon-bar-react.png` });

			const [, adaptedSel] = await openDemo("icon-bar", { scenario: "selected" });
			await expect(adaptedSel.getByRole("button", { name: "搜索" })).toHaveAttribute("aria-pressed", "true");
		}

		// 6. theme-toggle
		{
			const [orig, adapted] = await openDemo("theme-toggle");
			const oBtn = orig.getByRole("button", { name: "切换浅色与深色" });
			await oBtn.click();
			await expect(orig.locator("body > ol")).toContainText("dark");
			const aBtn = adapted.getByRole("button", { name: "切换浅色与深色" });
			await expect(aBtn).toHaveAttribute("data-slot", "toggle");
			await expect(aBtn).toHaveAttribute("aria-pressed", "false");
			await aBtn.click();
			await expect(aBtn).toHaveAttribute("aria-pressed", "true");
			await expect(adapted.locator("body > ol")).toContainText("dark");

			const [, adaptedSizes] = await openDemo("theme-toggle", { scenario: "sizes", dark: true });
			await expect(adaptedSizes.locator(".act-theme-track")).toHaveCount(3);
			if (captures && fw === "vue") await page.screenshot({ path: `${captures}/theme-toggle-vue-dark.png` });
		}

		// 7. tabs
		{
			const [orig, adapted] = await openDemo("tabs");
			await orig.getByRole("tab", { name: /动态/ }).click();
			await expect(orig.locator("body > ol")).toContainText("activity");
			const actTab = adapted.getByRole("tab", { name: /动态/ });
			await actTab.click();
			await expect(actTab).toHaveAttribute("aria-selected", "true");
			await expect(adapted.getByRole("tabpanel")).toContainText("实时动态");
			await actTab.press("ArrowRight");
			await expect(adapted.getByRole("tab", { name: /设置/ })).toHaveAttribute("aria-selected", "true");
			await page.waitForTimeout(350);
			if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/tabs-svelte-light.png` });

			await page.check("#compact");
			const overflow = (list) => list.scrollWidth - list.clientWidth;
			await expect.poll(() => adapted.getByRole("tablist").evaluate(overflow)).toBeLessThanOrEqual(1);

			const [, adaptedLine] = await openDemo("tabs", { scenario: "underline", rtl: true, compact: true });
			expect(await adaptedLine.getByRole("tablist").evaluate(overflow)).toBeLessThanOrEqual(1);
			await expect(adaptedLine.locator('.act-tabs-list[data-slot="tabs-list"]')).toHaveAttribute("data-variant", "line");
			await expect(adaptedLine.locator(".act-tabs-indicator")).toHaveAttribute("data-variant", "underline");
			const [, adaptedVert] = await openDemo("tabs", { scenario: "vertical", dark: true });
			await expect(adaptedVert.locator('.act-tabs[data-slot="tabs"]')).toHaveAttribute("data-orientation", "vertical");
		}

		// 8. breadcrumbs
		{
			const [orig, adapted] = await openDemo("breadcrumbs");
			await orig.locator('[data-slot="breadcrumb-ellipsis-menu-trigger"]').click();
			await expect(orig.getByRole("menu")).toBeVisible();
			const trigger = adapted.getByRole("button", { name: "展开折叠的路径层级" });
			await expect(adapted.locator('[data-slot="breadcrumb"]')).toHaveCount(1);
			await trigger.click();
			await expect(adapted.getByRole("menu")).toBeVisible();
			await adapted.getByRole("menuitem", { name: "设计系统" }).click();
			await expect(adapted.locator("body > ol")).toContainText("design");
			await expect(adapted.locator('script[type="application/ld+json"]')).toHaveCount(1);
			await adapted.getByRole("button", { name: "重置路径" }).click();
			await expect(adapted.locator("body > ol")).toContainText("trail");
			if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/breadcrumbs-svelte-light.png` });

			const [, adaptedEmpty] = await openDemo("breadcrumbs", { scenario: "empty" });
			await expect(adaptedEmpty.locator("main")).toContainText("暂无路径层级");
		}

		expect(errors, `${fw} errors`).toEqual([]);
		await page.close();
		console.log(`✓ ${fw}: all 8 actions demos passed`);
	}
} finally {
	await browser.close();
}
