import { expect, test } from "@playwright/test";

test.describe.configure({ timeout: 90_000 });
test.use({ viewport: { width: 1440, height: 1000 } });

// Registry defaults intentionally stay Chinese for standalone installs. English canvases
// must override both visible copy and native/screen-reader labels, including hidden ones.
for (const slug of [
	"attachment",
	"avatar",
	"code-block",
	"marker",
	"message-scroller",
	"pagination",
	"sheet",
	"spinner",
	"stepper",
	"slider-field",
	"tags-input",
]) {
	test(`${slug} English canvas does not inherit Chinese defaults`, async ({ page }) => {
		await page.goto(`/docs/components/${slug}`);
		await page.getByRole("button", { name: "Style tuner", exact: true }).first().click();
		const canvas = page.locator("[role=dialog][data-component-tuner] [data-tuning-current]");
		await expect(canvas).toBeVisible();
		const leaks = await canvas.evaluate((root) => {
			const strings: string[] = [];
			const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
			while (walker.nextNode()) {
				const node = walker.currentNode;
				if (!node.parentElement?.closest("code,pre,style,script"))
					strings.push(node.textContent ?? "");
			}
			for (const element of root.querySelectorAll("*")) {
				for (const name of ["aria-label", "title", "placeholder", "alt"])
					strings.push(element.getAttribute(name) ?? "");
				if (element instanceof HTMLInputElement) strings.push(element.value);
			}
			return [...new Set(strings.filter((value) => /\p{Script=Han}/u.test(value)))];
		});
		expect(leaks).toEqual([]);
	});
}

for (const zh of [false, true]) {
	const prefix = zh ? "/zh" : "";
	test(`theme preview notifications can be dismissed in ${zh ? "Chinese" : "English"}`, async ({ page }) => {
		await page.goto(`${prefix}/preview/sonner`);
		await page.getByRole("button", { name: zh ? "显示通知" : "Show Toast" }).first().click();
		const region = page.getByRole("region", { name: zh ? /^通知 / : /^Notifications / });
		const text = region.getByText(zh ? "日程已创建" : "Event has been created");
		await expect(text).toBeVisible();
		await region.getByRole("button", { name: zh ? "关闭通知" : "Close toast" }).click();
		await expect(text).toBeHidden();
	});

	test(`Global token editor names every increment and decrement control in ${zh ? "Chinese" : "English"}`, async ({
		page,
	}) => {
		await page.goto(`${prefix}/themes`, { waitUntil: "networkidle" });
		await page.getByRole("tab", { name: zh ? "全局 Token 调节器" : "Global Token Editor" }).click();
		const aside = page.getByRole("complementary", { name: zh ? "全局 token" : "Global tokens" });
		const sliders = aside.getByRole("slider");
		await expect(sliders.first()).toBeVisible();
		for (const slider of await sliders.all()) {
			const label = await slider.getAttribute("aria-label");
			expect(label).toBeTruthy();
			await expect(
				aside.getByRole("button", { name: `${zh ? "增大" : "Increase "}${label}`, exact: true }),
			).toHaveCount(1);
			await expect(
				aside.getByRole("button", { name: `${zh ? "减小" : "Decrease "}${label}`, exact: true }),
			).toHaveCount(1);
		}
	});

	test(`Alert tuner uses ${zh ? "Chinese" : "English"} in controls and independent comparison panes`, async ({
		page,
	}) => {
		await page.goto(`${prefix}/docs/components/alert`);
		await page
			.getByRole("button", { name: zh ? "样式调节器" : "Style tuner", exact: true })
			.first()
			.click();
		const editor = page.getByRole("dialog");
		await expect(
			editor.getByRole("slider", {
				name: zh ? "横向留白（px）" : "Horizontal padding (px)",
				exact: true,
			}),
		).toBeVisible();
		await editor.getByText(zh ? "并排对比" : "Side by side", { exact: true }).click();
		const draft = editor.locator("[data-tuning-current]");
		const before = editor.locator("[data-tuning-before]");
		await draft.getByRole("button", { name: zh ? "撤销" : "Undo", exact: true }).click();
		await expect(
			draft.getByRole("region", { name: zh ? "已撤销示例操作" : "Example action undone" }),
		).toBeVisible();
		await expect(
			before.getByRole("region", { name: zh ? "示例项目已归档" : "Example project archived" }),
		).toBeVisible();
		await expect(
			editor.getByRole("link", { name: zh ? "全局设计规范页" : "global design guidelines page" }),
		).toHaveAttribute("href", `${prefix}/themes`);
	});
	for (const example of ["sonner", "sidebar"] as const) {
		test(`${example} preview inherits the ${zh ? "Chinese" : "English"} route`, async ({
			page,
		}) => {
			await page.goto(`${prefix}/docs/components/${example}`);
			await page
				.getByRole("button", { name: zh ? "样式调节器" : "Style tuner", exact: true })
				.first()
				.click();
			const frame = page.getByRole("dialog").locator(`[data-preview-frame="${example}"]`);
			await expect(frame).toHaveAttribute("src", `${prefix}/${example}-preview`);
			const preview = frame.contentFrame();
			await expect(preview.locator("html")).toHaveAttribute("lang", zh ? "zh-CN" : "en");
			if (example === "sonner") {
				await preview
					.getByRole("button", { name: zh ? "撤销" : "Undo", exact: true })
					.press("Enter");
				await expect(preview.locator("[data-sonner-preview-result]")).toHaveText(
					zh ? "已撤销本地演示操作" : "Local demo action undone",
				);
			} else {
				await expect(
					preview.getByRole("heading", { name: zh ? "项目工作台" : "Project workspace" }),
				).toBeVisible();
				await expect(preview.locator('[data-sidebar="trigger"]')).toHaveAccessibleName(
					zh ? "切换侧边栏" : "Toggle sidebar",
				);
			}
		});
	}
}
