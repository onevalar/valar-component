import { expect, test } from "@playwright/test";
import { isUnpublishedBasicComponentHref } from "../src/lib/basic-component-visibility.js";

for (const { locale, prefix, query, component, section, parent, example, exampleLabel } of [
	{
		locale: "zh",
		prefix: "/zh",
		query: "日期选择器",
		component: "组件",
		section: "章节",
		parent: "日历",
		example: "已预订日期",
		exampleLabel: "示例",
	},
	{
		locale: "en",
		prefix: "",
		query: "Date Picker",
		component: "Component",
		section: "Section",
		parent: "Calendar",
		example: "Booked Dates",
		exampleLabel: "Example",
	},
]) {
	test(`global search distinguishes component, section and example (${locale})`, async ({
		page,
		request,
	}) => {
		test.setTimeout(90_000);
		const requests: string[] = [];
		page.on("request", (req) => {
			const path = new URL(req.url()).pathname;
			if (path.startsWith("/api/search")) requests.push(path);
		});
		await page.goto(`${prefix}/docs/components`, { waitUntil: "domcontentloaded" });
		// The SSR header is visible before its document-level shortcut listener is mounted.
		await expect(
			page.getByRole("banner").getByRole("button", { name: /^(Switch to|切换到)/ })
		).toBeEnabled({ timeout: 30_000 });
		await page.keyboard.press("Control+k");
		const dialog = page.getByRole("dialog");
		const input = dialog.getByRole("combobox");
		await expect(input).toBeFocused();
		expect(requests).toHaveLength(0);
		await input.fill(query);
		const rows = dialog.getByRole("option");
		await expect(rows.first()).toContainText(component);
		await expect(rows.first()).toContainText(`${prefix}/docs/components/date-picker`);
		const calendar = rows
			.filter({ hasText: `${prefix}/docs/components/calendar#` })
			.filter({ hasText: section })
			.filter({ hasText: parent });
		await expect(calendar.first()).toContainText(query);
		expect(requests).toEqual([`/api/search/${locale}.json`]);
		const response = await request.get(requests[0]);
		expect(response.ok()).toBe(true);
		const entries: { href: string }[] = await response.json();
		expect(
			entries.every(
				({ href }) => href.startsWith(`${prefix}/docs`) && !isUnpublishedBasicComponentHref(href)
			)
		).toBe(true);
		expect(new Set(entries.map((entry) => entry.href)).size).toBe(entries.length);
		const verifyAnchor = async (title: string) => {
			await expect(page).toHaveURL(new RegExp(`${prefix}/docs/components/calendar#`), {
				timeout: 20_000,
			});
			await expect(page.getByRole("heading", { name: title, exact: true })).toBeInViewport();
		};
		await calendar.first().click();
		await verifyAnchor(query);
		await page.keyboard.press("Control+k");
		await input.fill(example);
		await expect(rows.first()).toContainText(exampleLabel);
		await expect(rows.first()).toContainText(parent);
		await rows.first().click();
		await verifyAnchor(locale === "en" ? "Booked dates" : example);
		await page.keyboard.press("/");
		await input.fill(query);
		await expect(rows.first()).toHaveAttribute("aria-selected", "true");
		await input.press("Enter");
		await expect(page).toHaveURL(new RegExp(`${prefix}/docs/components/date-picker$`), {
			timeout: 20_000,
		});
		expect(requests).toHaveLength(1);
	});
}
