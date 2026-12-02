import { expect, test } from "@playwright/test";

test("the workspace sidebar loads in the localized usage example", async ({ page }) => {
	for (const chinese of [true, false]) {
		await page.goto(`${chinese ? "/zh" : ""}/docs/components/sidebar?framework=svelte`);
		const preview = page.locator('[data-framework-usage="svelte"] [data-preview-name="sidebar-workspace"]');
		const projects = preview.getByRole("button", { name: chinese ? "项目" : "Projects", exact: true });
		await projects.click();
		await expect(projects).toHaveAttribute("aria-current", "page");
	}
});

test("the Markdown conversation uses the selected language after switching in place", async ({ page }) => {
	await page.goto("/zh/docs/components/code-block");
	const preview = page.locator('[data-preview-name="code-block-markdown"]:visible');
	for (const chinese of [true, false, true]) {
		await expect(preview.getByText(chinese ? "如何为 React 搜索输入框添加防抖？" : "How do I debounce a search input in React?", { exact: true })).toBeVisible();
		await expect(preview.getByRole("button", { name: chinese ? "复制" : "Copy", exact: true })).toBeVisible();
		await page.getByRole("button", { name: chinese ? "切换到English" : "Switch to 中文", exact: true }).first().click();
	}
});

test("Alert translates expanded feedback while keeping the same copyable example", async ({ page }) => {
	await page.addInitScript(() => {
		Object.defineProperty(navigator, "clipboard", {
			value: { writeText: async (text: string) => sessionStorage.setItem("copied-example", text) },
		});
	});
	await page.goto("/zh/docs/components/alert?framework=svelte");
	let source: string | undefined;
	for (const chinese of [true, false]) {
		const panel = page.getByRole("tabpanel", { name: chinese ? "使用组件" : "Use", exact: true });
		const alert = panel.getByRole("group", { name: chinese ? "分流指引" : "Triage guidance", exact: true });
		await alert.getByRole("button", { name: chinese ? "查看详情" : "View details" }).click();
		await expect(alert.getByRole("button", { name: chinese ? "隐藏详情" : "Hide details" })).toHaveAttribute("aria-expanded", "true");
		await expect(panel.getByText(chinese ? "新议题会留在分流队列中，等待审查。" : "Incoming issues stay in Triage until someone reviews them.", { exact: true }).first()).toBeVisible();
		const code = panel.locator('[data-slot="code"] pre').filter({ hasText: "Review incoming requests" }).first();
		await expect(code).toContainText("View details");
		const controls = code.locator('xpath=ancestor::*[@data-slot="code"]');
		await controls.getByRole("button", { name: chinese ? "查看代码" : "View Code", exact: true }).click();
		await page.evaluate(() => sessionStorage.removeItem("copied-example"));
		await controls.getByRole("button", { name: chinese ? "复制" : "Copy", exact: true }).click();
		const copied = await page.evaluate(() => sessionStorage.getItem("copied-example"));
		expect(copied).toContain("View details");
		if (chinese) {
			source = copied!;
			await page.getByRole("button", { name: "切换到English", exact: true }).first().click();
		} else {
			expect(copied).toBe(source);
		}
	}
});

for (const tab of ["状态与调节", "使用组件"]) {
	test(`Chinese Button examples in ${tab} use localized controls, names and feedback`, async ({
		page,
	}) => {
		await page.goto("/zh/docs/components/button", { waitUntil: "networkidle" });
		await page.getByRole("tab", { name: tab, exact: true }).click();
		const preview = page.getByRole("tabpanel", { name: tab, exact: true }).locator('[data-slot="preview"]');
		await expect(preview).toHaveCount(13);
		if (tab === "使用组件") {
			const source = page.locator('[data-slot="code"] pre').filter({ hasText: "Create team" });
			await expect(source).toContainText("$lib/components/ui/button/index.js");
			await expect(source).not.toContainText("$lib/i18n");
		}
		for (const name of [
			"创建团队",
			"导出 CSV",
			"自定义侧栏",
			"特小",
			"小",
			"默认",
			"大",
			"按钮",
			"描边",
			"次要",
			"幽灵",
			"危险",
			"链接",
			"新建分支",
			"派生仓库",
			"设置团队",
			"归档",
			"举报",
			"稍后提醒",
		]) {
			await expect(preview.getByRole("button", { name, exact: true }).first()).toBeVisible();
		}
		await expect(preview.getByRole("button", { name: "提交", exact: true })).toHaveCount(5);
		const unread = preview.getByRole("button", { name: "仅显示未读", exact: true });
		await unread.click();
		await expect(unread).toHaveAttribute("aria-pressed", "true");
		await preview.getByRole("button", { name: "保存更改", exact: true }).click();
		await expect(preview.getByRole("button", { name: "正在保存", exact: true })).toHaveAttribute(
			"aria-busy",
			"true"
		);
		await expect(preview.getByRole("status").filter({ hasText: "已保存更改" })).toHaveText(
			"已保存更改 (1)"
		);
		await expect(preview.getByRole("link", { name: "打开示例", exact: true })).toBeVisible();
		await expect(preview.getByRole("link", { name: "不可用的链接", exact: true })).toHaveAttribute(
			"aria-disabled",
			"true"
		);
		await preview.getByRole("button", { name: "更多选项", exact: true }).click();
		await expect(page.getByRole("menuitem", { name: "标为已读", exact: true })).toBeVisible();
		await page.getByRole("menuitem", { name: "添加标签", exact: true }).focus();
		await page.keyboard.press("ArrowRight");
		await expect(page.getByRole("menuitemradio", { name: "工作", exact: true })).toBeVisible();
	});
}

test("the shared Button Group preview switches languages on its own page", async ({ page }) => {
	await page.goto("/zh/docs/components/button-group", { waitUntil: "networkidle" });
	const toolbar = page.getByRole("group", { name: "消息工具栏", exact: true });
	await expect(toolbar.getByRole("button", { name: "归档", exact: true })).toBeVisible();
	await page.getByRole("button", { name: "切换到English", exact: true }).first().click();
	const english = page.getByRole("group", { name: "Message toolbar", exact: true });
	await expect(english.getByRole("button", { name: "Archive", exact: true })).toBeVisible();
});

for (const tab of ["状态与调节", "使用组件"]) {
	test(`Accordion localizes all six examples in ${tab}`, async ({ page }) => {
		await page.goto("/zh/docs/components/accordion", { waitUntil: "networkidle" });
		await page.getByRole("tab", { name: tab, exact: true }).click();
		const preview = page.getByRole("tabpanel", { name: tab, exact: true }).locator('[data-slot="preview"]');
		await expect(preview).toHaveCount(6);
		await expect(preview.getByText("订阅与账单", { exact: true })).toBeVisible();
		for (const name of [
			"有哪些配送方式？",
			"退货政策是什么？",
			"如何联系客服？",
			"如何重置密码？",
			"可以更改订阅方案吗？",
			"支持哪些付款方式？",
			"通知设置",
			"隐私与安全",
			"账单与订阅",
			"如何查看账户历史记录？",
			"如何更新邮箱地址？",
			"如何计费？",
			"我的数据安全吗？",
			"支持哪些集成？",
			"有哪些订阅方案？",
			"何时扣款？",
			"如何取消订阅？",
		]) {
			const trigger = preview.getByRole("button", { name, exact: true });
			if ((await trigger.getAttribute("aria-expanded")) !== "true") await trigger.click();
			await expect(trigger).toHaveAttribute("aria-expanded", "true");
			const item = preview.locator('[data-slot="accordion-item"]').filter({ has: page.getByRole("button", { name, exact: true }) });
			await expect(item.locator('[data-slot="accordion-content"]')).toContainText(/\p{Script=Han}/u);
		}
		await expect(preview.getByRole("button", { name: "高级功能说明", exact: true })).toBeDisabled();
	});

	test(`Button Group localizes all twelve examples and their overlays in ${tab}`, async ({
		page,
	}) => {
		await page.goto("/zh/docs/components/button-group", { waitUntil: "networkidle" });
		await page.getByRole("tab", { name: tab, exact: true }).click();
		const preview = page.getByRole("tabpanel", { name: tab, exact: true }).locator('[data-slot="preview"]');
		await expect(preview).toHaveCount(12);
		for (const name of [
			"消息工具栏",
			"媒体控制",
			"小号按钮示例",
			"默认按钮示例",
			"大号按钮示例",
			"聊天操作",
			"剪贴板操作",
			"分段按钮操作",
			"议题提示词操作",
			"搜索控件",
			"消息编辑器",
			"会话操作",
			"转账",
			"Copilot 任务操作",
		]) {
			await expect(preview.getByRole("group", { name, exact: true })).toBeVisible();
		}
		await expect(preview.getByRole("textbox", { name: "搜索内容" })).toHaveAttribute(
			"placeholder",
			"搜索…"
		);
		await preview.getByRole("button", { name: "语音模式", exact: true }).click();
		await expect(preview.getByPlaceholder("录制并发送语音…")).toBeDisabled();
		await preview.getByRole("button", { name: "选择编程工具" }).click();
		await page.getByRole("menuitemradio", { name: "终端" }).click();
		await preview.getByRole("button", { name: "准备议题提示词" }).click();
		await expect(preview.getByText("已为终端准备好议题提示词。", { exact: true })).toBeVisible();
		await preview.getByRole("button", { name: "更多会话操作" }).click();
		await expect(page.getByRole("menuitem")).toHaveText([
			"静音会话",
			"标为已读",
			"举报会话",
			"屏蔽用户",
			"分享会话",
			"复制会话",
			"删除会话",
		]);
		await page.keyboard.press("Escape");
		await preview.getByLabel("币种： $", { exact: true }).click();
		await page.getByRole("option", { name: /欧元/ }).click();
		await expect(preview.getByLabel("币种： €", { exact: true })).toBeVisible();
		await preview.getByRole("button", { name: "打开任务面板" }).click();
		await expect(page.getByRole("textbox", { name: "任务描述" })).toHaveAttribute(
			"placeholder",
			"我需要…"
		);
	});
}
