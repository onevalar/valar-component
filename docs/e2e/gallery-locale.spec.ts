import { expect, test } from "@playwright/test";

for (const [path, decrease, increase, list] of [
	["/gallery", "Decrease Volume", "Increase Volume", "Tags"],
	["/zh/gallery", "减小音量", "增大音量", "标签"],
]) {
	test(`${path} names nested slider buttons and the tag list in the page language`, async ({
		page,
	}) => {
		await page.goto(path, { waitUntil: "domcontentloaded" });
		const slider = page.locator('[data-slot="slider-field"]');
		await expect(slider.getByRole("button", { name: decrease, exact: true })).toHaveCount(1);
		await expect(slider.getByRole("button", { name: increase, exact: true })).toHaveCount(1);
		await expect(
			page.locator('[data-slot="tags-input"]').getByRole("list", { name: list, exact: true })
		).toHaveCount(1);
	});
}
