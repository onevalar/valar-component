import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

for (const zh of [false, true]) {
	const prefix = zh ? "/zh/docs" : "/docs";
	const locale = zh ? "zh" : "en";
	test(`decorative spinners leave only the meaningful status in the ${locale} preview tree`, async ({
		page,
	}, info) => {
		const cases = [
			["attachment", "attachment-demo", 1, [zh ? "正在上传 · 64%" : "Uploading · 64%"]],
			["attachment", "attachment-states", 1, [zh ? "正在上传 · 64%" : "Uploading · 64%"]],
			["badge", "badge-spinner", 2, zh ? ["正在删除", "正在生成"] : ["Deleting", "Generating"]],
			["marker", "marker-demo", 1, [zh ? "正在思考…" : "Thinking..."]],
			[
				"marker",
				"marker-status",
				2,
				zh ? ["正在压缩对话", "正在运行测试"] : ["Compacting conversation", "Running tests"],
			],
		] as const;
		let previousPage = "";
		for (const [component, name, count, labels] of cases) {
			if (previousPage !== component)
				await page.goto(`${prefix}/components/${component}`, { waitUntil: "domcontentloaded" });
			previousPage = component;
			const preview = page.locator(`[data-preview-name="${name}"] [data-slot="preview"]`);
			await expect(preview.locator('[data-slot="spinner"]')).toHaveCount(count);
			const tree = await preview.ariaSnapshot();
			await info.attach(name, { body: tree, contentType: "text/plain" });
			for (const label of labels) expect(tree).toContain(label);
			expect(tree).not.toMatch(/加载中|status "Loading"/i);
			await expect(
				preview.getByRole("status").and(preview.locator('[data-slot="spinner"]'))
			).toHaveCount(0);
		}
	});

	test(`chat exposes a localized scroll-to-bottom action in the ${locale} tree`, async ({
		page,
	}, info) => {
		await page.goto(`${prefix}/ai-elements/chat`, { waitUntil: "domcontentloaded" });
		const preview = page.locator('[data-preview-name="chat-demo"] [data-slot="preview"]');
		const send = preview.getByRole("button", { name: zh ? "发送" : "Send", exact: true });
		// Two scripted turns give the timeline enough content to scroll in either language.
		for (let i = 0; i < 2; i++) {
			await send.click();
			await expect(preview.locator('[data-slot="message-scroller-content"]')).toHaveAttribute(
				"aria-busy",
				"false",
				{ timeout: 20000 }
			);
		}
		const viewport = preview.locator('[data-slot="message-scroller-viewport"]');
		await viewport.hover();
		await page.mouse.wheel(0, -2000);
		const name = zh ? "滚动到底部" : "Scroll to bottom";
		const button = preview.getByRole("button", { name, exact: true });
		await expect(button).toBeVisible();
		const tree = await preview.ariaSnapshot();
		await info.attach("chat-demo", { body: tree, contentType: "text/plain" });
		expect(tree).toContain(`region "${zh ? "消息" : "Messages"}"`);
		expect(tree).toContain(`button "${name}"`);
	});
}
