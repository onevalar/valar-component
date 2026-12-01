import { expect, test } from "@playwright/test";

test("theme row and picker keep their measured desktop geometry", async ({ page }) => {
	await page.goto("/view/settings-01", { waitUntil: "networkidle" });
	const trigger = page.getByRole("combobox", { name: "Interface theme" });
	const row = page.locator('[data-slot="field"]').filter({ has: trigger });
	await expect(row).toHaveCSS("height", "65px");
	await expect(row).toHaveCSS("padding", "16px");
	await expect(row).toHaveCSS("gap", "12px");
	await expect(row.locator('[data-slot="field-content"]')).toHaveCSS("gap", "3px");
	await expect(row.locator("p")).toHaveCSS("font-size", "12px");
	await expect(row.locator("p")).toHaveCSS("font-weight", "450");
	await expect(trigger).toHaveCSS("width", "188px");
	await expect(trigger).toHaveCSS("height", "30px");
	await expect(trigger).toHaveCSS("border-radius", "8px");
	await expect(trigger.locator("svg")).toHaveCSS("width", "10px");
	await expect(trigger.getByText("Aa")).toBeVisible();
	await trigger.press("Enter");
	const list = page.getByRole("listbox");
	await expect(list).toHaveCSS("width", "202px");
	await expect(list).toHaveCSS("border-radius", "12px");
	const options = list.getByRole("option");
	await expect(options).toHaveCount(3);
	for (const option of await options.all()) {
		await expect(option).toHaveCSS("height", "32px");
		await expect(option).toHaveCSS("font-weight", "450");
		expect((await option.boundingBox())!.width).toBeGreaterThanOrEqual(200);
		const swatch = option.getByText("Aa", { exact: true });
		await expect(swatch).toBeVisible();
		expect(await swatch.locator("..").evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
			true
		);
	}
	await page.keyboard.press("Escape");
	await expect(trigger).toBeFocused();
	await expect(trigger).toHaveCSS("outline-offset", "-1px");

	await page.setViewportSize({ width: 320, height: 720 });
	await expect(row).toHaveCSS("flex-direction", "column");
	const narrow = (await row.boundingBox())!;
	expect(narrow.height).toBeGreaterThan(65);
	expect((await trigger.boundingBox())!.width).toBeCloseTo(narrow.width - 32, 0);
});

for (const colorScheme of ["light", "dark"] as const) {
	test(`project footer, date pills and continuous weekend bands in ${colorScheme}`, async ({
		page,
	}) => {
		await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
		await page.goto("/view/projects-01", { waitUntil: "networkidle" });
		await page.getByRole("button", { name: "New project" }).click();
		const composer = page.getByRole("dialog", { name: "New project" });
		await expect(composer.locator("footer")).toHaveCSS("height", "53px");
		await expect(composer.locator("footer")).toHaveCSS("padding", "12px 20px");
		await composer.getByRole("button", { name: "Target date" }).click();
		const picker = page.getByRole("dialog", { name: "Target date" });
		const day = picker.getByRole("tab", { name: "Day", exact: true });
		const width = (await day.boundingBox())!.width;
		expect(width).toBeGreaterThanOrEqual(32);
		expect(width).toBeLessThanOrEqual(36);
		await expect(day).not.toHaveCSS("box-shadow", "none");
		const grid = picker.getByRole("grid");
		const weekends = grid.locator("thead [data-weekend]");
		await expect(weekends).toHaveText(["Sa", "Su"]);
		await expect(grid.locator("tbody tr")).toHaveCount(6);
		await expect(grid).toHaveCSS(
			"background-color",
			colorScheme === "light" ? "rgb(255, 255, 255)" : "lch(16.433 1.3 272)"
		);
		await expect(grid.locator("thead")).not.toHaveCSS("box-shadow", "none");
		const lastRow = (await grid.locator("tbody tr").last().boundingBox())!;
		for (const header of await weekends.all()) {
			const band = await header.evaluate((el) => {
				const style = getComputedStyle(el, "::before");
				return {
					height: parseFloat(style.height),
					width: parseFloat(style.width),
					color: style.backgroundColor,
				};
			});
			const box = (await header.boundingBox())!;
			expect(band.height).toBeGreaterThanOrEqual(lastRow.y + lastRow.height - box.y);
			expect(band.width).toBeCloseTo(box.width, 0);
			expect(band.color).toBe(colorScheme === "light" ? "rgb(247, 247, 247)" : "lch(19.5 1.3 272)");
		}
	});
}
