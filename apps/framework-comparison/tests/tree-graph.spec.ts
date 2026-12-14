import { test, expect } from "@playwright/test";
for (const base of ["5212/tree-graph.html", "5213/", "5214/"]) {
	test(`${base} tree and leap day`, async ({ page }) => {
		page.on("pageerror", (error) => console.error(error.message));
		await page.setViewportSize({ width: 280, height: 500 });
		const url = `http://127.0.0.1:${base}?example=`;
		await page.goto(url + "file-tree");
		const row = (id: string) => page.locator(`[data-node-id="${id}"]`);
		await row("src").focus({ timeout: 12000 });
		for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight");
		await expect(row("a")).toBeFocused();
		await page.keyboard.press("Enter");
		await page.keyboard.press("ArrowDown");
		await expect(row("c")).toBeFocused();
		await row("c").click({ modifiers: ["Shift"] });
		await expect(page.locator("output")).toHaveText("a, c");
		await page.keyboard.press("ArrowLeft");
		await expect(row("ui")).toBeFocused();
		await page.keyboard.press("ArrowLeft");
		await page.getByRole("searchbox").fill("input");
		await expect(row("c")).toBeVisible();
		await expect(row("a")).toHaveCount(0);
		await page.goto(url + "contribution-graph&theme=dark");
		await expect(page.locator("[data-date]")).toHaveCount(33, { timeout: 12000 });
		const rows = page.getByRole("grid").getByRole("row");
		await expect(rows).toHaveCount(7);
		await expect(rows.getByRole("gridcell")).toHaveCount(33);
		await expect(rows.nth(3).getByRole("gridcell").first()).toHaveAttribute(
			"data-date",
			"2024-02-28"
		);
		await page.locator('[data-date="2024-02-28"]').focus();
		await page.keyboard.press("ArrowDown");
		const leap = page.locator('[data-date="2024-02-29"]');
		await expect(leap).toBeFocused();
		await expect(leap).toHaveAttribute("data-count", "0");
		await page.evaluate(() => (document.documentElement.dir = "rtl"));
		await expect(page.getByRole("tooltip")).toHaveCSS("direction", "ltr");
		await expect(page.getByRole("tooltip")).toBeInViewport({ ratio: 1 });
		await page.keyboard.press("Enter");
		await expect(page.locator("output")).toHaveText("2024-02-29");
		await page.keyboard.press("Home");
		await expect(page.locator('[data-date="2024-02-28"]')).toBeFocused();
		await page.keyboard.press("ArrowRight");
		await page.keyboard.press("Space");
		await expect(page.locator("output")).toHaveText("2024-03-06");
		await expect(leap).toHaveAccessibleName("0 commits on 29 Feb 2024");
		await page.goto(url + "file-tree&lang=zh");
		const filter = page.getByRole("searchbox", { name: "筛选文件" });
		await filter.fill("missing");
		await expect(page.getByText("没有匹配的文件")).toBeVisible();
		await filter.clear();
		await expect(row("src")).toBeVisible();
		await page.goto(url + "contribution-graph&lang=zh");
		await expect(page.getByRole("grid")).toHaveAccessibleName("贡献热力图");
		await expect(leap).toHaveAccessibleName("0 次提交 · 2024年2月29日");
		await leap.focus();
		await expect(page.getByRole("tooltip")).toContainText("2024年2月29日");
		await expect(page.getByRole("tooltip")).toHaveCSS("transition-duration", "0s");
		await expect(leap).toHaveCSS("animation-name", "none");
		await expect(page.getByText("2024 年共 11 次贡献")).toBeVisible();
	});
}
