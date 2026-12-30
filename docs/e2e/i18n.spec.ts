import { expect, test } from "@playwright/test";

test("Chinese homepage offers both catalogs in the first narrow viewport", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/zh");
	const nav = page.getByRole("navigation", { name: "浏览组件库" });
	const components = nav.getByRole("link", { name: /浏览组件/ });
	const scenes = nav.getByRole("link", { name: "查看界面示例" });
	await expect(components).toBeInViewport({ ratio: 1 });
	await expect(scenes).toBeInViewport({ ratio: 1 });
	await expect(components).toHaveAttribute("href", "/zh/docs/components");
	await scenes.click();
	await expect(page).toHaveURL(/\/zh\/docs\/ai-elements$/);
});

test("language switching preserves the document and URL state", async ({ page }) => {
	let release!: () => void;
	const scripts = new Promise<void>((resolve) => {
		release = resolve;
	});
	await page.route("**/*", async (route) => {
		if (route.request().resourceType() === "script") await scripts;
		await route.continue();
	});
	await page.goto("/docs/components/button?ref=locale#usage", { waitUntil: "domcontentloaded" });
	await expect(page.locator("html")).toHaveAttribute("lang", "en");
	const switcher = page.getByRole("button", { name: "Switch to 中文", exact: true }).first();
	try {
		await expect(switcher).toBeDisabled();
	} finally {
		release();
	}
	await switcher.click();
	await expect(page).toHaveURL(/\/zh\/docs\/components\/button\?ref=locale#usage$/);
	await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
	await expect(page.locator("header nav").first().getByRole("link")).toHaveText([
		"AI 对话",
		"基础组件",
		"高级组件",
		"主题设计",
		"设计规范",
		"说明文档",
	]);
	await expect(page.getByRole("heading", { level: 1, name: "按钮", exact: true })).toBeVisible();
	await page.getByRole("button", { name: "切换到English", exact: true }).first().click();
	await expect(page).toHaveURL(/\/docs\/components\/button\?ref=locale#usage$/);
	await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("Chinese changelog retains its entries and localized direction navigation", async ({
	page,
}) => {
	await page.goto("/zh/docs/changelog");
	await expect(page.locator('a[href="/zh/docs/changelog/2026-10"]').first()).toBeVisible();
	await page.locator('a[href="/zh/docs/direction"]').first().click();
	await expect(page).toHaveURL(/\/zh\/docs\/direction$/);
	await expect(
		page.getByRole("heading", { level: 1, name: "方向 / RTL", exact: true })
	).toBeVisible();
	await page.goto("/zh/docs/components/number-field");
	await expect(
		page.getByRole("heading", { level: 1, name: "数值输入", exact: true })
	).toBeVisible();
});

test("new Chinese documentation is server rendered with the correct language", async ({
	request,
}) => {
	for (const slug of ["number-field", "tags-input", "stepper", "slider-field", "color-picker"]) {
		const response = await request.get(`/zh/docs/components/${slug}`);
		expect(response.ok(), slug).toBe(true);
		expect(await response.text()).toContain('<html lang="zh-CN"');
	}
});
