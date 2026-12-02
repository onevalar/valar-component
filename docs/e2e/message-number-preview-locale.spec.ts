import { expect, test } from "@playwright/test";

for (const lang of ["en", "zh"] as const) {
	const zh = lang === "zh";
	const docs = `${zh ? "/zh" : ""}/docs/components`;

	test(`${lang} names message viewports, including ones created by the first send`, async ({
		page,
	}) => {
		await page.goto(`${docs}/message-scroller?framework=svelte`, { waitUntil: "domcontentloaded" });
		const send = zh ? "发送" : "Send";
		const sendMessage = zh ? "发送消息" : "Send Message";
		for (const [name, action] of [
			["group-chat"],
			["previous-context"],
			["load-history"],
			["demo", send],
			["streaming", send],
			["anchoring", sendMessage],
			["animation", sendMessage],
		]) {
			const preview = page.locator(
				`[data-preview-name="message-scroller-${name}"]:visible [data-slot="preview"]`
			);
			if (action) await preview.getByRole("button", { name: action, exact: true }).click();
			await expect(preview.locator('[data-slot="message-scroller-viewport"]')).toHaveAccessibleName(
				zh ? "消息" : "Messages"
			);
		}
	});

	test(`${lang} number examples name exposed controls and report invalid input`, async ({
		page,
	}) => {
		await page.goto(`${docs}/number-field?framework=svelte`, { waitUntil: "domcontentloaded" });
		for (const name of ["demo", "form"]) {
			const preview = page.locator(
				`[data-preview-name="number-field-${name}"]:visible [data-slot="preview"]`
			);
			const fields = preview.getByRole("spinbutton");
			const count = name === "demo" ? 2 : 1;
			await expect(fields).toHaveCount(count);
			for (const label of zh ? ["减小", "增大"] : ["Decrease", "Increase"]) {
				await expect(preview.getByRole("button", { name: label, exact: true })).toHaveCount(count);
			}
			for (const field of await fields.all()) {
				await field.fill("abc");
				await expect(field).toHaveJSProperty(
					"validationMessage",
					zh ? "请输入有效的数字。" : "Enter a valid number."
				);
			}
		}
	});
}
