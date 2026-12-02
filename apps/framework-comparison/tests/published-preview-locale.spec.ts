import { expect, test } from "@playwright/test";

for (const [framework, base] of [
	["react", process.env.VALAR_REACT_URL ?? "http://127.0.0.1:5213/"],
	["vue", process.env.VALAR_VUE_URL ?? "http://127.0.0.1:5214/"],
] as const) {
	for (const lang of ["en", "zh"]) {
		const zh = lang === "zh";
		const url = (example: string, scenario = "sample") =>
			`${base}?${new URLSearchParams({ example, lang, scenario })}`;
		if (framework === "vue") {
			for (const block of ["calendar-01", "calendar-04"]) {
				test(`vue ${lang}: ${block} moves between months by accessible name`, async ({ page }) => {
					await page.goto(url(block));
					const heading = page.locator('[data-slot$="calendar-heading"]');
					await expect(heading).toHaveText(zh ? "2025年6月" : "June 2025");
					await page
						.getByRole("button", { name: zh ? "下个月" : "Next month", exact: true })
						.click();
					await expect(heading).toHaveText(zh ? "2025年7月" : "July 2025");
					await page
						.getByRole("button", { name: zh ? "上个月" : "Previous month", exact: true })
						.press("Enter");
					await expect(heading).toHaveText(zh ? "2025年6月" : "June 2025");
				});
			}
		}
		test(`${framework} ${lang}: agent copies its translated reply but code copies verbatim`, async ({
			page,
			context,
		}) => {
			await context.grantPermissions(["clipboard-read", "clipboard-write"]);
			await page.goto(url("agent-01"));
			await expect(page.locator("html")).toHaveAttribute("lang", zh ? "zh-CN" : "en");
			await page
				.getByRole("button", { name: zh ? /界面评审清单/ : /Interface review checklist/ })
				.click();
			await page.getByRole("button", { name: zh ? "复制回复" : "Copy reply" }).click();
			const clipboard = () => page.evaluate(() => navigator.clipboard.readText());
			await expect
				.poll(clipboard)
				.toContain(
					zh
						? "1. 确认页面标题与当前场景一致。"
						: "1. Confirm that the page title matches the current view."
				);
			await page.goto(url("ai-message"));
			await page.getByRole("button", { name: zh ? "复制代码" : "Copy code" }).click();
			await expect
				.poll(clipboard)
				.toBe(
					`import { Dialog, DialogContent, DialogTrigger } from "@valar/${framework}-ui/dialog";`
				);
		});
		test(`${framework} ${lang}: projects localizes the empty workspace and preserves typed names`, async ({
			page,
		}) => {
			await page.goto(url("projects-01", "empty"));
			await page
				.getByRole("button", { name: zh ? "创建第一个项目" : "Create first project" })
				.click();
			const dialog = page.getByRole("dialog");
			const create = dialog.getByRole("button", {
				name: zh ? "创建项目" : "Create project",
				exact: true,
			});
			await create.click();
			await expect(dialog.getByRole("alert")).toHaveText(
				zh ? "请输入项目名称。" : "Enter a project name."
			);
			await dialog
				.getByRole("textbox", { name: zh ? "项目名称" : "Project name" })
				.fill("Docs 文档");
			await create.click();
			await expect(page.getByRole("button", { name: "Docs 文档", exact: true })).toBeVisible();
			await page.goto(url("projects-01", "single"));
			await expect(
				page.getByRole("button", {
					name: zh ? "组件文档整理" : "Component documentation",
					exact: true,
				})
			).toBeVisible();
			await expect(
				page.getByRole("button", { name: zh ? "预览性能优化" : "Preview performance", exact: true })
			).toHaveCount(0);
		});
		test(`${framework} ${lang}: appointment calendar starts in the requested locale and can switch`, async ({
			page,
		}) => {
			await page.goto(url("calendar-12"));
			await expect(
				page.getByText(zh ? "选择预约日期" : "Select the dates for your appointment", {
					exact: true,
				})
			).toBeVisible();
			await page.getByRole("combobox", { name: zh ? "选择语言" : "Select language" }).click();
			await page.getByRole("option", { name: "Español" }).click();
			await expect(page.getByText("Selecciona las fechas para tu cita")).toBeVisible();
			await expect(page.locator('[lang="es"] [aria-label*="septiembre"]').first()).toBeAttached();
		});
		test(`${framework} ${lang}: dashboard edits start with the translated seed`, async ({
			page,
		}) => {
			await page.goto(url("dashboard-01"));
			const cover = zh ? "封面" : "Cover page";
			await page.getByRole("button", { name: cover, exact: true }).click();
			const dialog = page.getByRole("dialog", { name: zh ? "编辑章节" : "Edit section" });
			const header = dialog.getByRole("textbox", { name: zh ? "标题" : "Header" });
			await expect(header).toHaveValue(cover);
			await header.fill("Custom 标题");
			await dialog.getByRole("button", { name: zh ? "提交" : "Submit" }).click();
			await expect(page.getByRole("button", { name: "Custom 标题", exact: true })).toBeVisible();
		});
		test(`${framework} ${lang}: quick message announces the selected mode in context`, async ({
			page,
		}) => {
			await page.goto(url("new-components-01"));
			const text = page.getByRole("textbox", {
				name: zh ? "提问、搜索或聊天" : "Ask, Search or Chat",
			});
			await text.fill("User 原文");
			const form = page.locator("form").filter({ has: text });
			await form.getByRole("button", { name: zh ? "自动" : "Auto", exact: true }).click();
			await page.getByRole("menuitemradio", { name: zh ? "手动" : "Manual" }).click();
			await page.keyboard.press("Escape");
			await expect(page.getByRole("menu")).toBeHidden();
			await form.getByRole("button", { name: zh ? "发送消息" : "Send message" }).click();
			await expect(
				page.getByText(zh ? "消息已在本地发送 · 手动" : "Message sent locally · Manual", {
					exact: true,
				})
			).toBeVisible();
		});
	}
}
