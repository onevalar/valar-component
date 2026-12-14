import { expect, test } from "@playwright/test";
for (const [framework, base] of Object.entries({
	svelte: "http://127.0.0.1:5212/svelte.html",
	react: "http://127.0.0.1:5213/",
	vue: "http://127.0.0.1:5214/",
})) {
	test(`${framework}: reversing a touch scroll does not commit mid-gesture`, async ({ page }) => {
		await page.goto(`${base}?example=wheel-picker&theme=dark`);
		const wheel = page.getByRole("listbox");
		const box = (await wheel.boundingBox())!;
		const session = await page.context().newCDPSession(page);
		const status = page.locator("output");
		for (const offset of [110, 75, 35, 10, 55, 100, 140, 155]) {
			await session.send("Input.dispatchTouchEvent", {
				type: offset === 110 ? "touchStart" : "touchMove",
				touchPoints: [{ x: box.x + box.width / 2, y: box.y + offset }],
			});
		}
		await expect(status).toHaveText("12:00 · Changes: 0");
		await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
		await expect(status).toHaveText(/^(8|9|10):00 · Changes: 1$/);
		await expect(wheel.getByRole("option", { selected: true })).toBeEnabled();
	});
	test(`${framework}: wheel settles once, skips disabled times and preserves parent scroll`, async ({
		page,
	}) => {
		await page.goto(`${base}?example=wheel-picker`);
		const wheel = page.getByRole("listbox"),
			status = page.locator("output");
		await expect(status).toHaveText("12:00 · Changes: 0");
		await wheel.press("ArrowUp");
		await expect(status).toHaveText("10:00 · Changes: 1");
		await wheel.press("Home");
		await expect(status).toHaveText("8:00 · Changes: 2");
		await wheel.press("End");
		await expect(status).toHaveText("18:00 · Changes: 3");
		await wheel.evaluate((el) => {
			const row = el.children[0].getBoundingClientRect().height;
			el.scrollTop = 2 * row;
			el.scrollTop = 6 * row;
		});
		await expect(status).toHaveText("14:00 · Changes: 4");
		await wheel.press("End");
		await wheel.hover();
		await page.mouse.wheel(0, 320);
		await expect
			.poll(() => page.getByRole("dialog").evaluate((el) => el.scrollTop))
			.toBeGreaterThan(0);
		await expect(status).toHaveText("18:00 · Changes: 5");
	});
	test(`${framework}: IME Enter and Escape preserve free text`, async ({ page }) => {
		await page.setViewportSize({ width: 280, height: 500 });
		await page.goto(`${base}?example=autocomplete&lang=zh&theme=dark`);
		const input = page.locator("input[name=tag]");
		await input.fill("设");
		await input.press("ArrowDown");
		await input.press("ArrowDown");
		await expect(page.getByRole("option", { selected: true })).toHaveText("设计系统");
		const list = await page.getByRole("listbox").boundingBox();
		const adjacent = await page.getByRole("heading", { name: "已有标签" }).boundingBox();
		expect(list!.y + list!.height).toBeLessThanOrEqual(adjacent!.y);
		await input.dispatchEvent("compositionstart");
		await input.press("Enter");
		await expect(input).toHaveValue("设");
		await input.dispatchEvent("compositionend");
		await input.press("Escape");
		await expect(input).toHaveValue("设");
		await expect(input).toHaveAttribute("aria-expanded", "false");
		await input.press("ArrowDown");
		await input.press("Enter");
		await expect(input).toHaveValue("设计");
		await input.fill("自定义");
		await input.press("Tab");
		await expect(page.locator("output")).toHaveText("自定义");
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(280);
	});
}
