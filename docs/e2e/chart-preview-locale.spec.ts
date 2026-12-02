import { expect, test } from "@playwright/test";

// UTC-midnight sample dates must not shift to the previous day in western time zones.
test.use({ timezoneId: "America/Los_Angeles" });

for (const chinese of [false, true]) {
	const prefix = chinese ? "/zh" : "";
	const title = chinese ? "条形图 · 交互式" : "Bar Chart - Interactive";

	test(`${chinese ? "Chinese" : "English"} interactive chart keeps series keys and localizes dates`, async ({
		page,
	}) => {
		await page.goto(`${prefix}/charts/bar`);
		const chart = page.getByRole("group", { name: title, exact: true });
		const card = page.locator('[data-slot="card"]').filter({ has: chart });
		const mobile = card.getByRole("button", { name: chinese ? /移动端/ : /Mobile/ });
		const day = chart.locator(".lc-tooltip-rect").nth(14); // April 15, mobile: 170
		await day.waitFor(); // LayerChart creates its SVG after hydration and measurement.
		await mobile.click();
		await expect(mobile).toHaveAttribute("aria-pressed", "true");
		await day.hover();
		const tooltip = page.locator('[data-slot="chart-tooltip"]:visible');
		await expect(tooltip).toContainText(chinese ? "2024年4月15日" : "Apr 15, 2024");
		await expect(tooltip).toContainText(chinese ? "页面浏览量" : "Page Views");
		await expect(tooltip).toContainText("170");

		await page.goto(`${prefix}/docs/components/chart`);
		await page.getByRole("group", { name: title, exact: true }).first().waitFor();
	});
}
