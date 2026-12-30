import { expect, test } from "@playwright/test";

for (const zh of [false, true]) {
	test(`Color Picker localizes the panel without changing stored colors (${zh ? "zh" : "en"})`, async ({
		page,
	}) => {
		// A native screen picker cannot be automated; exercise its browser API contract.
		await page.addInitScript(() => {
			Object.defineProperty(window, "EyeDropper", {
				configurable: true,
				value: class {
					async open() {
						return { sRGBHex: "#AABBCC" };
					}
				},
			});
		});
		const label = zh ? "主色" : "Primary color";
		const named = (zhSuffix: string, enSuffix: string) =>
			zh ? `${label}：${zhSuffix}` : `${label}: ${enSuffix}`;
		await page.goto(`${zh ? "/zh" : ""}/docs/components/color-picker`);
		await page.getByRole("button", { name: `${label} #2563eb`, exact: true }).click();
		const panel = page.locator('[data-slot="color-picker-content"]').filter({ visible: true });
		await expect(panel).toHaveAttribute("lang", zh ? "zh" : "en");
		await expect(panel.getByText(zh ? "预设色" : "Presets", { exact: true })).toBeVisible();
		const presets = panel.getByRole("group", { name: named("预设", "Presets"), exact: true });
		await presets.getByRole("button", { name: "#dc2626", exact: true }).click();
		const hex = panel.getByRole("textbox", { name: named("十六进制", "Hex color"), exact: true });
		await expect(hex).toHaveValue("#dc2626");
		await hex.fill("#xyz");
		await expect(hex).toHaveAccessibleDescription(
			zh ? /只能输入十六进制字符/ : /Use hexadecimal digits/
		);
		const formats = panel.getByRole("group", { name: named("色值格式", "Color format") });
		await formats.getByRole("button", { name: "RGB" }).click();
		await expect(panel.getByRole("spinbutton", { name: named("R", "R"), exact: true })).toHaveValue(
			"220"
		);
		await formats.getByRole("button", { name: "HEX" }).click();
		const area = panel.getByRole("slider", {
			name: named("饱和度与明度", "Saturation and brightness"),
		});
		await expect(area).toHaveAttribute(
			"aria-valuetext",
			zh ? /^饱和度 \d+%，明度 \d+%$/ : /^Saturation \d+%, brightness \d+%$/
		);
		await expect(
			panel.getByRole("slider", { name: named("色相", "Hue"), exact: true })
		).toBeVisible();
		await expect(
			panel.getByRole("slider", { name: named("不透明度", "Opacity"), exact: true })
		).toBeVisible();
		const pipette = panel.getByRole("button", {
			name: named("吸管取色", "Eyedropper"),
			exact: true,
		});
		await expect(pipette).toHaveAttribute("title", zh ? "吸管取色" : "Eyedropper");
		await pipette.click();
		await expect(hex).toHaveValue("#aabbcc");
		await panel.getByRole("button", { name: zh ? /最近使用/ : /Recent colors/ }).click();
		await expect(
			panel
				.getByRole("group", { name: named("最近使用", "Recent colors"), exact: true })
				.getByRole("button", { name: "#aabbcc", exact: true })
		).toBeVisible();
		expect(
			await page.evaluate(() =>
				JSON.parse(localStorage.getItem("valar-color-picker-recent") ?? "[]")
			)
		).toEqual(["#aabbcc", "#dc2626"]);
		await page.keyboard.press("Escape");
		await page.getByRole("button", { name: "Playground", exact: true }).first().click();
		const tuner = page.locator("[data-tuning-current]");
		await tuner.getByRole("button", { name: zh ? /^演示颜色 #/ : /^Demo color #/ }).click();
		await expect(
			tuner.getByRole("button", {
				name: zh ? "演示颜色：吸管取色" : "Demo color: Eyedropper",
				exact: true,
			})
		).toBeVisible();
		// A Playground URL reopens that editor on reload. Close its picker first,
		// then return to the docs sample to verify that recent colors persist there.
		await page.keyboard.press("Escape");
		await expect(
			tuner.getByRole("button", { name: zh ? /^演示颜色 #/ : /^Demo color #/ })
		).toBeFocused();
		await page.keyboard.press("Escape");
		await expect(page.locator("[data-playground]")).toHaveCount(0);
		await expect(page).not.toHaveURL(/playground=1/);
		await page.reload({ waitUntil: "networkidle" });
		await page
			.getByRole("button", { name: zh ? /^主色 #/ : /^Primary color #/ })
			.first()
			.click();
		await panel.getByRole("button", { name: zh ? /最近使用/ : /Recent colors/ }).click();
		await expect(panel.getByRole("button", { name: "#aabbcc", exact: true })).toBeVisible();
	});
}
