import { expect, test } from "@playwright/test";

for (const chinese of [true, false]) {
	const path = chinese ? "/zh/preview" : "/preview";
	test(`${path}/calendar names both month controls in the preview language`, async ({ page }) => {
		await page.goto(`${path}/calendar`);
		await expect(
			page.getByText(chinese ? "跨月日期范围" : "Range Multiple Months", { exact: true })
		).toBeVisible();
		for (const slot of ["calendar", "range-calendar"]) {
			const calendar = page.locator(`[data-slot="${slot}"]`).first();
			const firstDay = calendar.locator(`[data-${slot}-day]`).first();
			const initialDate = await firstDay.getAttribute("data-value");
			expect(initialDate).toBeTruthy();
			await calendar
				.getByRole("button", { name: chinese ? "下个月" : "Next", exact: true })
				.click();
			await expect(firstDay).not.toHaveAttribute("data-value", initialDate!);
			await calendar
				.getByRole("button", { name: chinese ? "上个月" : "Previous", exact: true })
				.click();
			await expect(firstDay).toHaveAttribute("data-value", initialDate!);
		}
	});
	for (const [demo, english, zh, count] of [
		["combobox", "This field is required.", "此项为必填项。", 2],
		["input-otp", "Invalid code. Please try again.", "验证码无效，请重试。", 1],
		["select", "Please select a valid fruit.", "请选择有效的水果选项。", 1],
	] as const) {
		test(`${path}/${demo} renders localized validation feedback`, async ({ page }) => {
			await page.goto(`${path}/${demo}`);
			const body = page.locator('[data-slot="example-content"]');
			const message = body.getByText(chinese ? zh : english, { exact: true });
			await expect(message).toHaveCount(count);
			await expect(message.first()).toBeVisible();
			await expect(body.getByText(chinese ? english : zh, { exact: true })).toHaveCount(0);
		});
	}
}
