import { expect, test } from "@playwright/test";

for (const chinese of [false, true]) {
	const prefix = chinese ? "/zh" : "";
	const locale = chinese ? "Chinese" : "English";

	test(`${locale} command search uses the displayed label and keeps its command value`, async ({
		page,
	}) => {
		await page.goto(`${prefix}/preview/command`);
		await page
			.getByRole("button", { name: chinese ? "打开菜单" : "Open Menu" })
			.first()
			.click();
		const dialog = page.getByRole("dialog", { name: chinese ? "命令面板" : "Command palette" });
		const search = dialog.getByRole("combobox", { name: chinese ? "命令" : "Commands" });
		const calendar = chinese ? "日历" : "Calendar";
		await search.fill(calendar);
		await expect(dialog.getByRole("option")).toHaveCount(1);
		await expect(dialog.getByRole("option", { name: calendar })).toHaveAttribute(
			"data-value",
			"Calendar"
		);
		await search.fill("no-such-command-123");
		await expect(dialog.getByText(chinese ? "未找到结果。" : "No results found.")).toBeVisible();
	});

	test(`${locale} pagination announces the newly selected page`, async ({ page }) => {
		await page.goto(`${prefix}/preview/pagination`);
		const pages = page.getByRole("navigation", { name: chinese ? "分页" : "Pagination" }).first();
		await pages.getByRole("button", { name: chinese ? "下一页" : "Next page" }).click();
		await expect(
			pages.getByRole("button", { name: chinese ? "第 3 页" : "Page 3" })
		).toHaveAttribute("aria-current", "page");
	});
}
