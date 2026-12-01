import { expect, test } from "@playwright/test";

for (const colorScheme of ["light", "dark"] as const) {
	test(`Agent composer and message geometry in ${colorScheme}`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
		await page.goto("/view/agent-01", { waitUntil: "networkidle" });
		const editor = page.getByRole("textbox", { name: "Message Agent" });
		const shell = page.locator('[data-slot="input-group"]').filter({ has: editor });
		const send = shell.getByRole("button", { name: "Send message" });
		await expect(shell).toHaveCSS("padding", "12px");
		await expect(shell).toHaveCSS("border-radius", "10px");
		await expect(shell).toHaveCSS(
			"background-color",
			colorScheme === "light" ? "lch(99.997 0.5 282)" : "lch(7.32 0.85 272)"
		);
		if (colorScheme === "dark") await expect(editor).toHaveCSS("color", "rgb(255, 255, 255)");
		await expect(editor).toHaveCSS("font-size", "15px");
		await expect(editor).toHaveCSS("font-weight", "450");
		await expect(editor).toHaveCSS("line-height", "24px");
		for (const axis of ["width", "height"]) {
			await expect(send).toHaveCSS(axis, "24px");
			await expect(send.locator("svg")).toHaveCSS(axis, "14px");
		}

		await page.getByRole("button", { name: /Interface review checklist/ }).click();
		const user = page.getByRole("group", { name: "Your message" });
		const bubble = user.locator('[data-slot="bubble-content"]');
		await expect(bubble).toHaveCSS("padding", "8px 12px");
		await expect(bubble).toHaveCSS("border-radius", "8px");
		if (colorScheme === "light") {
			await expect(bubble).toHaveCSS("background-color", "lch(96.5 0 282)");
		}
		await expect(user.locator("p").first()).toHaveCSS("font-weight", "450");
		const reply = page.getByRole("group", { name: "Agent reply" });
		await expect(reply.locator("p").first()).toHaveCSS("font-weight", "450");

		// Chat previews can scope the blue theme below the document's light/dark mode.
		await reply.evaluate((node) => node.classList.add("theme-blue"));
		const selection = await reply
			.locator("p")
			.first()
			.evaluate((node) => {
				const style = getComputedStyle(node, "::selection");
				return [style.backgroundColor, style.color];
			});
		expect(selection).toEqual(
			colorScheme === "light"
				? ["oklch(0.57 0.191 255.5 / 0.22)", "oklch(0.218 0.003 282)"]
				: ["oklch(0.587 0.197 255.457 / 0.32)", "oklch(1 0 0)"]
		);
	});
}
