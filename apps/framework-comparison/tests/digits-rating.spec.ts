import { test, expect } from "@playwright/test";
for (const [framework, url] of Object.entries({
	svelte: "http://127.0.0.1:5212/svelte.html",
	react: "http://127.0.0.1:5213/",
	vue: "http://127.0.0.1:5214/",
})) {
	test(`${framework} rating submits only committed scores`, async ({ page }) => {
		await page.goto(`${url}?example=rating`);
		const group = page.getByRole("radiogroup").first(),
			stars = group.getByRole("radio");
		const data = () =>
			page
				.locator("form")
				.evaluate((form) => Object.fromEntries(new FormData(form as HTMLFormElement)));
		await stars.last().hover();
		await expect(group.locator("[data-active=true]")).toHaveCount(5);
		expect(await data()).toEqual({ score: "3", previous: "4" });
		await stars.last().click();
		await page.getByText("Save", { exact: true }).click();
		await expect(page.locator("output")).toHaveText("5");
		await stars.last().press("0");
		await expect(group).toHaveAccessibleName("Rating: 0 / 5");
		await page.keyboard.press("5");
		await expect(stars.last()).toBeFocused();
		await stars.last().click();
		expect(await data()).toEqual({ score: "0", previous: "4" });
		await page.getByText("Reset", { exact: true }).click();
		await expect(group).toHaveAccessibleName("Rating: 3 / 5");
		expect(await data()).toEqual({ score: "3", previous: "4" });
		await expect(page.locator("[role=radio]:disabled")).toHaveCount(10);
	});
	test(`${framework} number display settles only the latest change`, async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "no-preference" });
		await page.goto(`${url}?example=number-display`);
		const readout = page.locator("[data-slot=number-display] [aria-live]");
		const add = page.getByText("+1", { exact: true });
		await add.click();
		await expect(readout).toHaveText("1,000");
		await expect(page.locator("small")).toHaveText("Updates: 1");
		await page.getByText("Instant").click();
		await page.evaluate(async () => {
			const buttons = [...document.querySelectorAll("button")];
			for (const text of ["+1", "−1", "−1", "Rolling"]) {
				buttons.find((b) => b.textContent?.trim() === text)!.click();
				await new Promise(requestAnimationFrame);
			}
		});
		await expect(readout).toHaveText("999");
		await expect(page.locator("small")).toHaveText("Updates: 2");
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.getByText("Instant").click();
		await add.click();
		await expect(readout).toHaveText("1,000");
		await expect(page.locator("small")).toHaveText("Updates: 3");
		expect(
			await page
				.locator("[data-slot=number-display]")
				.evaluate((el) => el.getAnimations({ subtree: true }).length)
		).toBe(0);
	});
}
