import { test, expect, type Locator, type Page } from "@playwright/test";

const action = (root: Page | Locator, name: string) =>
	root.getByRole("button", { name, exact: true });
const mode = (root: Locator, name: string) => root.getByRole("radio", { name, exact: true });

async function open(page: Page, slug: string, locale = "/zh") {
	await page.goto(`${locale}/docs/components/${slug}?playground=1`);
	const editor = page.locator(`[data-playground="${slug}"]`);
	await expect(editor).toBeVisible();
	return editor;
}

async function number(editor: Locator, label: string, value: number) {
	const slider = editor.getByRole("slider", { name: label, exact: true });
	await slider.press("Enter");
	const input = editor.getByRole("textbox", { name: label + "数值", exact: true });
	await input.fill(String(value));
	await input.press("Enter");
	await expect(slider).toHaveAttribute("aria-valuenow", String(value));
}

async function noOverflow(page: Page, editor: Locator) {
	const dimensions = () =>
		editor.evaluate((el) => {
			const widths = [
				document.documentElement,
				el,
				...el.querySelectorAll('[data-slot="scroll-area-viewport"]'),
			];
			return widths
				.filter((node) => node.clientWidth && node.scrollWidth > node.clientWidth + 1)
				.map((node) => [node.className, node.clientWidth, node.scrollWidth]);
		});
	await expect.poll(dimensions).toEqual([]);
	expect(await page.evaluate(() => window.scrollX)).toBe(0);
}

test("Card · preview choices stay out of the saved style and the token readout tracks the preview", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1280, height: 790 });
	await page.emulateMedia({ colorScheme: "light" });
	const editor = await open(page, "card");
	const panel = editor.getByTestId("card-dials");
	const preview = editor.locator("[data-tuning-current]");
	const card = preview.locator('[data-slot="card"]');
	const field = preview.getByRole("textbox", { name: "项目名称" });
	const inherited = editor.getByRole("region", { name: "全局规范（只读）" });
	const host = page.locator("html");
	const rootRadius = () => host.evaluate((el) => getComputedStyle(el).getPropertyValue("--radius"));
	const radius = await rootRadius();
	await expect(panel.getByRole("slider")).toHaveCount(2);
	await expect(inherited.locator("dl")).toBeHidden();
	await action(inherited, "继承全局").press("Enter");
	await expect(inherited.locator("dl")).toBeVisible();
	await expect(
		inherited.locator("dl").locator("input, button, [role=slider], [role=combobox]")
	).toHaveCount(0);
	const swatch = inherited.locator('[data-token-name="--card"] dd span').first();
	const background = (node: Locator) => node.evaluate((el) => getComputedStyle(el).backgroundColor);
	const light = await background(card);
	await expect.poll(() => background(swatch)).toBe(light);
	expect((await preview.boundingBox())!.x).toBeLessThan((await panel.boundingBox())!.x);
	await field.fill("Private preview");
	await editor.getByRole("switch", { name: "封面" }).press("Space");
	await expect(preview.getByRole("img", { name: "Valar 标志" })).toBeVisible();
	await editor.getByRole("switch", { name: "操作栏" }).click();
	await expect(preview.locator('[data-slot="card-footer"]')).toHaveCount(0);
	await editor.getByRole("combobox", { name: "卡片尺寸" }).click();
	await expect(page.getByRole("option", { name: "小尺寸", exact: true })).toBeVisible();
	await page.keyboard.press("End");
	await page.keyboard.press("Enter");
	await expect(field).toHaveValue("Private preview");
	await expect(panel.getByRole("slider", { name: "默认尺寸留白（px）" })).toHaveCount(0);
	await number(editor, "小尺寸留白（px）", 22);
	await expect(card).toHaveCSS("--card-spacing", "22px");
	await mode(editor, "深色").click();
	await expect.poll(() => background(card)).not.toBe(light);
	await expect.poll(() => background(swatch)).toBe(await background(card));
	await expect(page.locator("html")).not.toHaveClass(/dark/);
	expect(await rootRadius()).toBe(radius);
	await action(editor, "版本与备份").click();
	await editor.getByRole("textbox", { name: "Card 版本名称" }).fill("Compact");
	await action(editor, "保存版本").click();
	await expect(editor.getByRole("status")).toContainText("Compact");
	const version = await page.evaluate(() =>
		Object.values(localStorage).find((s: string) => s.includes("Compact"))
	);
	expect(version).not.toContain("Private preview");
	expect(JSON.parse(version)[0].overrides).toEqual({ smallSpacing: 22 });
	await page.keyboard.press("Escape");
	await expect(editor).toHaveCount(0);
	await expect(page).not.toHaveURL(/playground/);
	await expect(action(page, "Playground").first()).toBeFocused();
});

test("Button · changing size filters the controls, local reset leaves global constraints intact", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 810 });
	const editor = await open(page, "button");
	const example = editor.locator("[data-tuning-current]");
	await expect(example.getByRole("button")).toHaveCount(7);
	await action(example, "收藏").press("Space");
	await expect(action(example, "已收藏")).toHaveAttribute("aria-pressed", "true");
	const slider = editor.getByRole("slider", { name: "默认 · 高度（px）" });
	await slider.scrollIntoViewIfNeeded();
	const startY = (await slider.boundingBox())!.y;
	await slider.press("ArrowRight");
	await expect(slider).toHaveAttribute("aria-valuenow", "33");
	expect(Math.abs((await slider.boundingBox())!.y - startY)).toBeLessThan(2);
	await expect(action(example, "发送")).toHaveCSS("height", "33px");
	await action(editor, "预览选项").press("Enter");
	await editor.getByRole("switch", { name: "预览禁用状态" }).click();
	await expect(action(example, "发送")).toBeDisabled();
	await editor.getByRole("combobox", { name: "按钮尺寸" }).click();
	await page.getByRole("option", { name: "小", exact: true }).click();
	await expect(action(example, "发送")).toHaveCSS("height", "28px");
	await number(editor, "小 · 高度（px）", 40);
	await expect(action(example, "发送")).toHaveCSS("width", "40px");
	await action(editor, "重置组件参数").click();
	await expect(action(example, "发送")).toHaveCSS("height", "28px");
	await editor.getByRole("combobox", { name: "按钮尺寸" }).click();
	await page.getByRole("option", { name: "默认", exact: true }).click();
	await expect(action(example, "发送")).toHaveCSS("height", "32px");
	await noOverflow(page, editor);
});
test("Edge Aura · live props redraw a paused surface and export a use site, never global CSS", async ({
	page,
}) => {
	const editor = await open(page, "edge-aura");
	const surface = editor.locator("[data-aura-playground]");
	const canvas = surface.locator("canvas");
	await expect(canvas).toBeVisible();
	await action(surface, "模拟输入").click();
	await expect(action(surface, "模拟输入")).toHaveAttribute("aria-pressed", "true");
	await action(surface, "保存脉冲").click();
	await expect(action(surface, "模拟输入")).toHaveAttribute("aria-pressed", "false");
	await action(surface, "暂停").click();
	await expect(surface).toHaveAttribute("data-paused", "true");
	await expect(action(surface, "模拟输入")).toBeDisabled();
	// Measure real pixels, not just the reactive label. A narrower band changes the rendered canvas.
	const pixels = () =>
		canvas.evaluate((node: HTMLCanvasElement) => {
			const context = node.getContext("2d")!;
			const rgba = context.getImageData(0, 0, node.width, node.height).data;
			let sum = 0;
			for (let i = 0; i < rgba.length; i += 16)
				sum += rgba[i]! + rgba[i + 1]! + rgba[i + 2]! + rgba[i + 3]!;
			return sum;
		});
	await expect.poll(pixels).toBeGreaterThan(0);
	const before = await pixels();
	await number(editor, "光带宽度（px）", 30);
	await expect.poll(pixels).not.toBe(before);
	const narrow = await pixels();
	await editor.getByRole("combobox", { name: /^流光色板/ }).click();
	await page.getByRole("option", { name: "Ocean", exact: true }).click();
	await expect(surface).toHaveAttribute("data-palette", "ocean");
	await expect.poll(pixels).not.toBe(narrow);
	await expect(surface).toHaveAttribute("data-paused", "true");
	await action(surface, "继续").click();
	await mode(editor, "深色").click();
	await action(editor, "版本与备份").click();
	await expect(action(editor, "复制用法")).toBeVisible();
	await expect(action(editor, "写回组件库…")).toHaveCount(0);
	await expect(editor.locator("code")).toContainText('palette="ocean"');
	await expect(editor.locator("code")).toContainText("band: 30");
	await page.keyboard.press("Escape");
	await expect(editor).toBeVisible();
	await expect(action(editor, "版本与备份")).toBeFocused();
});

test("Issue Composer · real issue interactions keep content separate from saved component layout", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1380, height: 900 });
	const editor = await open(page, "issue-composer");
	const iframe = editor.locator('[data-preview-frame="issue-composer"]');
	const frame = iframe.contentFrame();
	const title = frame.getByRole("textbox", { name: "标题", exact: true });
	const editorArea = title.locator("..");
	const dialog = frame.getByRole("dialog").first();
	const priority = frame.getByRole("button", { name: /^优先级 ·/ });
	const newIssue = frame.getByRole("button", { name: "新建问题", exact: true });
	await expect(title).toBeVisible();
	await frame.getByRole("button", { name: "创建问题", exact: true }).click();
	await expect(frame.getByRole("alert")).toContainText("请输入问题标题");
	await title.fill("Unpublished task");
	await frame.getByRole("textbox", { name: "描述", exact: true }).fill("Private body");
	await priority.click();
	await frame.getByRole("option", { name: /^紧急/ }).click();
	await expect(priority).toHaveAccessibleName("优先级 · 紧急");
	await number(editor, "编辑区留白（px）", 26);
	await expect(editorArea).toHaveCSS("padding-left", "26px");
	await number(editor, "标题与描述间距（px）", 12);
	await expect(editorArea).toHaveCSS("row-gap", "12px");
	await number(editor, "收起时最大宽度（px）", 520);
	await expect(dialog).toHaveCSS("width", "520px");
	await mode(editor, "深色").click();
	await expect(frame.locator("html")).toHaveClass(/dark/);
	await expect(title).toHaveValue("Unpublished task");
	await expect(priority).toHaveAccessibleName("优先级 · 紧急");
	await frame.getByRole("button", { name: "展开编辑区" }).click();
	await expect(dialog).toHaveAttribute("data-expanded", "true");
	await frame.getByRole("button", { name: "收起编辑区" }).click();
	await expect(dialog).toHaveAttribute("data-expanded", "false");
	const files = Array.from({ length: 4 }, (_, i) => ({
		name: `preview-${i}.txt`,
		mimeType: "text/plain",
		buffer: Buffer.from("test"),
	}));
	await frame.locator('input[type="file"]').setInputFiles(files);
	await expect(frame.getByRole("button", { name: /^移除附件/ })).toHaveCount(4);
	await expect(
		frame.locator('[data-slot="scroll-area-viewport"] ul[aria-label="附件"]')
	).toBeVisible();
	await action(editor, "版本与备份").click();
	await expect(editor.locator("code")).toContainText('--issue-composer-padding="26px"');
	await editor.getByRole("textbox", { name: "Issue Composer 版本名称" }).fill("Tight dialog");
	await action(editor, "保存版本").click();
	await expect(editor.getByRole("status")).toContainText("Tight dialog");
	const version = await page.evaluate(() => localStorage.getItem("valar.issue-composer-styles.v2"));
	expect(version).not.toMatch(/Private body|Unpublished task|\.txt/);
	expect(JSON.parse(version!)[0].overrides).toEqual({ padding: 26, editorGap: 12, width: 520 });
	await frame.getByRole("switch", { name: "继续创建" }).click();
	await title.press("Control+Enter");
	await expect(title).toHaveValue("");
	await expect(title).toBeFocused();
	await title.press("Escape");
	await expect(newIssue).toBeFocused();
	await newIssue.press("Enter");
	await expect(title).toBeVisible();
	await title.press("Escape");
	await expect(newIssue).toBeFocused();
	await newIssue.press("Escape");
	await expect(editor).toHaveCount(0);
	await expect(page).not.toHaveURL(/playground=1/);
	await expect(action(page, "Playground").first()).toBeFocused();
});

for (const slug of ["card", "edge-aura", "issue-composer"]) {
	test(`${slug} · compact English layout, dark canvas and reduced motion`, async ({ page }) => {
		await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
		await page.setViewportSize({ width: 320, height: 730 });
		const editor = await open(page, slug, "");
		const current = editor.locator("[data-tuning-current]");
		await expect(mode(editor, "Dark")).toHaveAttribute("aria-checked", "true");
		await expect(editor.getByRole("region", { name: "Global tokens (read-only)" })).toBeVisible();
		if (slug === "edge-aura") {
			await expect(editor.getByText("Motion reduced by system settings")).toBeVisible();
			await expect(action(editor, "Simulate typing")).toHaveCount(0);
		}
		if (slug === "issue-composer") {
			const frame = editor.frameLocator("[data-preview-frame]");
			await expect(frame.getByRole("textbox", { name: "Title", exact: true })).toBeVisible();
			expect(await frame.locator("html").evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
		}
		for (const width of [320, 390, 768, 1024]) {
			await page.setViewportSize({ width, height: 780 });
			const controls = editor.locator("[data-valar-dials]");
			await expect(controls).toBeVisible();
			await expect
				.poll(async () => {
					const a = (await current.boundingBox())!;
					const b = (await controls.boundingBox())!;
					return width < 756 ? a.y < b.y : a.x + a.width <= b.x;
				})
				.toBe(true);
			await noOverflow(page, editor);
		}
		await mode(editor, "Light").click();
		await expect(mode(editor, "Light")).toHaveAttribute("aria-checked", "true");
		await expect(page.locator("html")).toHaveClass(/dark/);
	});
}
test("Card · the light canvas is independent of the site theme, and its radius remains a global tier", async ({
	page,
}) => {
	await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
	const editor = await open(page, "card");
	const preview = editor.locator("[data-tuning-current]");
	const colors = () =>
		preview.evaluate((root) =>
			Array.from(
				root.querySelectorAll('[data-slot="card"], [data-slot="label"], input, button'),
				(node) => {
					const style = getComputedStyle(node);
					return [style.backgroundColor, style.color, style.borderColor, style.boxShadow];
				}
			)
		);
	const light = await colors();
	expect(light.length).toBeGreaterThan(3);
	await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
	await page.reload();
	await expect(page.locator("html")).toHaveClass(/dark/);
	await mode(editor, "浅色").click();
	await expect.poll(colors).toEqual(light);
	await mode(editor, "深色").click();
	await expect.poll(colors).not.toEqual(light);
	await page.addStyleTag({ content: ":root { --radius: 15px; }" });
	await editor.getByRole("combobox", { name: /^圆角档位/ }).click();
	await page.getByRole("option", { name: "xl · 1.4 × 基数", exact: true }).click();
	await expect(preview.locator('[data-slot="card"]')).toHaveCSS("border-top-left-radius", "21px");
	await expect(page.locator("html")).toHaveCSS("--radius", "15px");
	await mode(editor, "并排对比").click();
	await expect(editor.locator('[data-tuning-before] [data-slot="card"]')).not.toHaveCSS(
		"border-top-left-radius",
		"21px"
	);
	await expect(preview.locator('[data-slot="card"]')).toHaveCSS("border-top-left-radius", "21px");
});
test("Long version lists · overlay scrolling and keyboard choices stay inside a narrow preview", async ({
	page,
}) => {
	await page.setViewportSize({ width: 360, height: 710 });
	const editor = await open(page, "card");
	await action(editor, "版本与备份").click();
	await editor.getByRole("textbox", { name: "Card 版本名称" }).fill("First");
	await action(editor, "保存版本").click();
	await expect(editor.getByRole("status")).toContainText("First");
	await page.evaluate(() => {
		const key = "valar.card-styles.v2";
		const [version] = JSON.parse(localStorage.getItem(key)!);
		const versions = Array.from({ length: 50 }, (_, index) => ({
			...version,
			id: crypto.randomUUID(),
			name: `${index} · ${"长名称".repeat(15)}`,
		}));
		localStorage.setItem(key, JSON.stringify(versions));
	});
	await page.reload();
	await mode(editor, "并排对比").click();
	const compare = editor.getByRole("combobox", { name: "Card 对比版本" });
	await compare.press("Enter");
	const listbox = editor.getByRole("listbox", { name: "Card 对比版本" });
	const viewport = listbox.locator('[data-slot="scroll-area-viewport"]');
	await expect(viewport).toBeVisible();
	await expect.poll(() => viewport.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
	expect(await viewport.evaluate((el) => el.offsetWidth - el.clientWidth)).toBe(0);
	await page.keyboard.press("End");
	await page.keyboard.press("Enter");
	await expect(compare).toContainText("49 ·");
	await expect(compare).toBeFocused();
	await noOverflow(page, editor);
	await page.keyboard.press("Escape");
	await expect(editor).toHaveCount(0);
	const selected = page.getByRole("combobox", { name: "Card 使用版本" });
	await selected.click();
	await page.getByRole("option", { name: /^0 ·/ }).click();
	await expect(selected).toContainText("0 ·");
	await expect
		.poll(() => page.evaluate(() => document.documentElement.scrollWidth))
		.toBeLessThanOrEqual(360);
});
