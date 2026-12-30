import { test, expect, type Page, type FrameLocator, type Locator } from "@playwright/test";

test.describe.configure({ timeout: 100_000 });
test.use({ actionTimeout: 10000, viewport: { width: 1440, height: 920 } });
const button = (page: Page | FrameLocator, name: string) =>
	page.getByRole("button", { name, exact: true });
const panel = (page: Page) => page.locator("aside");
const canvas = (page: Page, name = "draft") =>
	page.frameLocator('[data-pane="' + name + '"] iframe');
const field = (page: Page, key: string) => panel(page).locator('[data-parameter="' + key + '"]');
const search = (page: Page) => panel(page).getByRole("searchbox");
const color = (el: Locator) => el.evaluate((element) => getComputedStyle(element).backgroundColor);
const primary = (frame: FrameLocator) => button(frame, "新建项目");
const sheet = (frame: FrameLocator) => frame.locator("html");
const token = (frame: FrameLocator, name: string) =>
	sheet(frame).evaluate(
		(root, key) =>
			getComputedStyle(root)
				.getPropertyValue("--" + key)
				.trim(),
		name
	);
async function setup(page: Page, path = "/zh/themes/studio") {
	await page.goto(path, { waitUntil: "domcontentloaded" });
	await expect(canvas(page).locator('[data-showcase="form"]')).toBeVisible({ timeout: 45000 });
	await expect(panel(page).locator("[data-parameter]").first()).toBeVisible();
}
async function allTokens(page: Page) {
	if (!(await search(page).isVisible()))
		await page.getByRole("button", { name: /^(全部参数|All tokens)$/ }).click();
}
async function previewOption(page: Page, name: string) {
	await page.getByRole("button", { name: /^(预览选项|Preview options)$/ }).click();
	await button(page, name).click();
}
async function previewContent(page: Page, name: string) {
	await page.getByRole("combobox", { name: /^(预览内容|Preview content)$/ }).click();
	await page.getByRole("option", { name, exact: true }).click();
}
async function setNumber(page: Page, key: string, value: number) {
	await allTokens(page);
	await search(page).fill(key.split(".")[1]);
	const input = field(page, key).getByRole("textbox");
	await input.fill(String(value));
	await input.press("Enter");
	await expect(input).toHaveValue(String(value));
}
async function noGutter(scope: Locator) {
	await expect
		.poll(() =>
			scope.evaluate((node) => [
				node.scrollWidth - node.clientWidth,
				node.offsetWidth - node.clientWidth,
			])
		)
		.toEqual([0, 0]);
}
test("edits multiple real components in isolation and keeps dialogs in their own pane", async ({
	page,
}) => {
	await setup(page);
	const draft = canvas(page);
	const host = button(page, "审查更改");
	const original = await color(host);
	const before = await color(primary(draft));
	const input = draft.getByRole("textbox", { name: "工作区名称" });
	const access = draft.locator('[data-showcase="form"] [data-slot="select-trigger"]');
	await expect(access).toHaveCSS(
		"height",
		await input.evaluate((el) => getComputedStyle(el).height)
	);
	await input.fill("Workspace");
	await button(page, "主色 · 翡翠").click();
	await expect(primary(draft)).toHaveCSS("background-color", /^oklch\(0\.5484/);
	await expect(field(page, "light.primary")).toContainText("#068565");
	const changed = await color(primary(draft));
	for (const control of [
		draft.locator('[data-slot="switch"]').first(),
		draft.locator('[data-slot="checkbox"]').first(),
		draft.locator('[data-slot="slider-range"]').first(),
	]) {
		await expect.poll(() => color(control)).toBe(changed);
	}
	expect(await color(host)).toBe(original);
	await previewOption(page, "与库内版本对照");
	const other = canvas(page, "other");
	await expect(primary(other)).toBeVisible();
	expect(await color(primary(other))).toBe(before);
	await expect(input).toHaveValue("Workspace");
	await expect(other.getByRole("textbox", { name: "工作区名称" })).toHaveValue("Workspace");
	await other.getByRole("switch").first().click();
	await expect(draft.getByRole("switch").first()).not.toBeChecked();
	await primary(draft).click();
	await expect(draft.getByRole("dialog")).toBeVisible();
	await expect(other.getByRole("dialog")).toHaveCount(0);
	await expect(page.getByRole("dialog")).toHaveCount(0);
	await page.keyboard.press("Escape");
	await expect(primary(draft)).toBeFocused();
	await button(page, "撤销").click();
	await expect.poll(() => color(primary(draft))).toBe(before);
	await button(page, "重做").click();
	await expect.poll(() => color(primary(draft))).toBe(changed);
	await previewOption(page, "浅深并排");
	await expect(sheet(draft)).toHaveClass(/dark/);
	await expect(sheet(other)).not.toHaveClass(/dark/);
	expect(await token(draft, "primary")).not.toBe(await token(other, "primary"));
	await button(page, "同步修改浅深配色").click();
	await button(page, "主色 · 珊瑚").click();
	await expect.poll(() => token(other, "primary")).toMatch(/^oklch\(0\.598 /);
	await expect.poll(() => token(draft, "primary")).toBe(await token(other, "primary"));
	await expect
		.poll(async () => (await color(primary(other))) === (await color(primary(draft))))
		.toBe(true);
	await allTokens(page);
	await button(page, "锁定品牌主色").click();
	await button(page, "深色").click();
	await button(page, "主色 · 紫色").click();
	await expect
		.poll(async () => (await color(primary(other))) === (await color(primary(draft))))
		.toBe(false);
	await button(page, "浅色").click();
	await expect(button(page, "主色 · 紫色")).toBeDisabled();
	await button(page, "还原未锁定的修改").click();
	await expect(host).toContainText("1");
	await button(page, "解锁品牌主色").click();
	await button(page, "还原未锁定的修改").click();
	await expect(host).not.toContainText("1");
});
test("numeric controls change actual geometry, keep pills, and group one pointer drag into one undo", async ({
	page,
}) => {
	await setup(page);
	const draft = canvas(page);
	const card = draft.locator("[data-slot=card]").first();
	const input = draft.getByRole("textbox", { name: "工作区名称" });
	const slider = field(page, "light.radius").getByRole("slider");
	const baseRadius = await slider.getAttribute("aria-valuenow");
	const track = field(page, "light.radius").locator("[data-slot=slider-track]");
	const box = (await track.boundingBox())!;
	await page.mouse.move(box.x + 8, box.y + 2);
	await page.mouse.down();
	await page.mouse.move(box.x + box.width * 0.82, box.y + 2, { steps: 15 });
	await page.mouse.up();
	await expect(slider).not.toHaveAttribute("aria-valuenow", baseRadius!);
	await button(page, "撤销").click();
	await expect(slider).toHaveAttribute("aria-valuenow", baseRadius!);
	await expect(button(page, "撤销")).toBeDisabled();
	await setNumber(page, "light.radius", 19);
	await expect(card).toHaveCSS("border-top-left-radius", "19px");
	await setNumber(page, "light.control-height", 42);
	await expect(primary(draft)).toHaveCSS("height", "42px");
	await expect(input).toHaveCSS("height", "42px");
	await expect(draft.locator('[data-showcase="form"] [data-slot="select-trigger"]')).toHaveCSS(
		"height",
		"42px"
	);
	expect(
		await primary(draft).evaluate((node) => parseFloat(getComputedStyle(node).borderRadius))
	).toBeGreaterThanOrEqual(21);
	await setNumber(page, "light.icon-size", 20);
	await expect(primary(draft).locator("svg")).toHaveCSS("width", "20px");
	await setNumber(page, "light.spacing", 4.5);
	await expect(card).toHaveCSS("padding-top", "18px");
	await setNumber(page, "light.border-width", 2);
	await expect(input).toHaveCSS("border-top-width", "2px");
	await setNumber(page, "theme.text-sm", 17);
	await expect(input).toHaveCSS("font-size", "17px");
	await expect(primary(draft)).toHaveCSS("font-size", "17px");
	await setNumber(page, "light.shadow-blur", 22);
	await expect(card).toHaveCSS("box-shadow", /22px/);
	await setNumber(page, "light.scrollbar-size", 15);
	await setNumber(page, "light.scrollbar-opacity", 55);
	await previewContent(page, "状态矩阵");
	const viewport = draft.locator("[data-slot=scroll-area-viewport]").first();
	await noGutter(viewport);
	await viewport.hover();
	await page.mouse.wheel(0, 320);
	await expect(draft.locator("[data-slot=scroll-area-scrollbar]").first()).toHaveCSS(
		"width",
		"15px"
	);
	await expect(draft.locator("[data-slot=scroll-area-thumb]").first()).toHaveCSS("opacity", "0.55");
	await noGutter(viewport);
	await search(page).fill("font-sans");
	await field(page, "light.font-sans").getByRole("combobox").click();
	await page.getByRole("option", { name: "等宽字体" }).click();
	await expect(draft.locator("body")).toHaveCSS("font-family", /monospace/);
	await search(page).fill("");
	await button(page, "已修改").click();
	await expect(panel(page).locator("[data-parameter]")).toHaveCount(10);
	await button(page, "重置尺寸与间距").click();
	await expect(panel(page).locator("[data-parameter]")).toHaveCount(5);
	await noGutter(panel(page).locator("[data-slot=scroll-area-viewport]").first());
});
test("separate bases, persisted presets, safe import and a failed write keep the draft", async ({
	page,
}) => {
	let posted: Record<string, unknown> | undefined;
	await page.route("**/__valar/token-overrides", async (route) => {
		posted = route.request().postDataJSON();
		await route.fulfill({ status: 409, json: { error: "Conflict" } });
	});
	await setup(page, "/zh/themes?edit=tokens");
	await expect(page).toHaveURL(/\/zh\/themes\/studio\/?$/);
	await button(page, "主色 · 紫色").click();
	await allTokens(page);
	await button(page, "锁定品牌主色").click();
	await setNumber(page, "light.radius", 14);
	await button(page, "预设").click();
	const dialog = page.getByRole("dialog");
	await dialog.getByRole("textbox", { name: "预设名称" }).fill("Iris");
	await button(page, "保存预设").click();
	await expect(dialog.getByText("Iris", { exact: true })).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(button(page, "预设")).toBeFocused();
	await page.getByRole("combobox", { name: "基础主题" }).click();
	await page.getByRole("option", { name: "Stone" }).click();
	await expect(button(page, "审查更改")).not.toContainText(/\d/);
	await search(page).fill("");
	await button(page, "主色 · 琥珀").click();
	await page.reload();
	await expect(page.getByRole("combobox", { name: "基础主题" })).toContainText("Stone");
	await expect(button(page, "主色 · 琥珀")).toHaveAttribute("aria-pressed", "true");
	await page.getByRole("combobox", { name: "基础主题" }).click();
	await page.getByRole("option", { name: "Neutral" }).click();
	await expect(button(page, "解锁品牌主色")).toBeVisible();
	await expect(field(page, "light.radius").getByRole("textbox")).toHaveValue("14");
	await button(page, "解锁品牌主色").click();
	await button(page, "还原未锁定的修改").click();
	await button(page, "预设").click();
	await button(page, "应用").click();
	await expect(button(page, "审查更改")).toContainText("2");
	await button(page, "预设").click();
	const next = page.waitForEvent("download");
	await button(page, "导出草稿").click();
	const download = await next;
	const preset = JSON.parse((await (await download.createReadStream()).toArray()).join(""));
	expect(preset).toMatchObject({
		base: "neutral",
		format: "valar.theme.v1",
		override: { light: { radius: "0.875rem" } },
	});
	expect(JSON.stringify(preset)).not.toContain("Valar Studio");
	const file = dialog.locator('input[type="file"]');
	for (const invalid of [
		{ ...preset, base: "stone" },
		{ ...preset, override: { light: { radius: "url(example)" } } },
	]) {
		await file.setInputFiles({
			name: "bad.json",
			mimeType: "application/json",
			buffer: Buffer.from(JSON.stringify(invalid)),
		});
		await expect(dialog.getByRole("alert")).toBeVisible();
	}
	await expect(button(page, "应用")).toBeVisible();
	await page.keyboard.press("Escape");
	await button(page, "还原未锁定的修改").click();
	await button(page, "预设").click();
	await file.setInputFiles({
		name: "saved.json",
		mimeType: "application/json",
		buffer: Buffer.from(JSON.stringify(preset)),
	});
	await expect(dialog).toHaveCount(0);
	await button(page, "审查更改").click();
	await expect(dialog).toContainText("docs/src/lib/registry/styles/valar/tokens.json");
	await expect(dialog).toContainText("0.875rem");
	await expect(dialog).toContainText("--primary");
	expect(posted).toBeUndefined();
	const confirm = button(page, "确认写回");
	if (!(await dialog.getByText(/生产预览仅支持导出/).count())) {
		await confirm.click();
		await expect(dialog.getByRole("alert")).toContainText("Conflict");
		expect(posted).toMatchObject({ base: "neutral", expected: {}, override: preset.override });
		await page.keyboard.press("Escape");
		await expect(button(page, "审查更改")).toContainText("2");
	} else {
		await expect(confirm).toHaveCount(0);
	}
});
test("narrow interactive preview, paired scrolling, keyboard input and reduced motion", async ({
	page,
}) => {
	await page.setViewportSize({ width: 320, height: 760 });
	await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
	await setup(page, "/themes/studio");
	const frame = canvas(page);
	await expect(frame.getByRole("button", { name: "New project" })).toBeVisible();
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
	await noGutter(panel(page).locator("[data-slot=scroll-area-viewport]").first());
	await noGutter(frame.locator("[data-slot=scroll-area-viewport]").first());
	await previewContent(page, "Components");
	await previewOption(page, "Light and dark");
	await previewOption(page, "Toggle panel");
	const other = canvas(page, "other");
	await expect(other.locator("[data-showcase]")).toHaveCount(7);
	const scroller = (frame: FrameLocator) =>
		frame.locator("[data-slot=scroll-area-viewport]").first();
	await scroller(frame).hover();
	await page.mouse.wheel(0, 260);
	await expect.poll(() => scroller(other).evaluate((e) => e.scrollTop)).toBeGreaterThan(100);
	await button(page, "Dark preview").click();
	await previewContent(page, "States");
	await expect(frame.locator("[data-view=matrix]")).toBeVisible();
	await noGutter(scroller(frame));
	const mixed = frame.getByRole("checkbox", { name: "Mixed", exact: true });
	const independent = frame.getByRole("checkbox", { name: "Interactive", exact: true });
	await expect(mixed).toHaveAttribute("aria-checked", "mixed");
	for (const state of ["true", "false", "mixed"]) {
		await mixed.press("Space");
		await expect(mixed).toHaveAttribute("aria-checked", state);
		await expect(independent).toBeChecked();
	}
	await button(frame, "Play").click();
	await expect(frame.locator(".track").first()).toHaveCSS("transition-duration", "0s");
	await previewOption(page, "Toggle panel");
	await allTokens(page);
	await search(page).fill("--radius");
	const slider = field(page, "light.radius").getByRole("slider");
	await slider.press("Enter");
	await expect(field(page, "light.radius").getByRole("textbox")).toBeFocused();
	await field(page, "light.radius").getByRole("textbox").fill("23");
	await page.keyboard.press("Enter");
	await expect(frame.locator('[data-slot="card"]').first()).toHaveCSS("border-radius", "23px");
	await button(page, "Review changes").click();
	await expect(page.getByRole("dialog")).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(button(page, "Review changes")).toBeFocused();
});
test("all six real scenes render in both schemes, isolated by frame", async ({ page }) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await setup(page);
	await previewOption(page, "浅深并排");
	await previewContent(page, "设置");
	for (const [name, sample] of [
		["设置", "偏好设置"],
		["我的问题", "分配给我"],
		["新建问题", "本次预览已创建"],
		["项目", "所有项目"],
		["Agent 对话", "新对话"],
		["仪表盘", "总收入"],
	]) {
		if (name !== "设置") {
			await page.getByRole("combobox", { name: "预览内容" }).click();
			await page.getByRole("option", { name, exact: true }).click();
		}
		for (const pane of ["draft", "other"]) {
			const frame = canvas(page, pane);
			await expect(frame.locator("[data-view=scenes]")).toContainText(sample, { timeout: 25000 });
			await noGutter(frame.locator("[data-slot=scroll-area-viewport]").first());
			await expect(sheet(frame)).toHaveCSS("color-scheme", pane === "draft" ? "dark" : "light");
		}
		if (name === "新建问题") {
			await button(canvas(page), "新建问题").click();
			await expect(canvas(page).getByRole("dialog")).toBeVisible();
			await expect(canvas(page, "other").getByRole("dialog")).toHaveCount(0);
			await page.keyboard.press("Escape");
		}
	}
	expect(errors).toEqual([]);
});
test("component editor uses the same undo model without losing its draft when opening Theme Studio", async ({
	page,
}) => {
	await page.goto("/zh/docs/components/card", { waitUntil: "networkidle" });
	await page.getByRole("button", { name: "Playground", exact: true }).first().click();
	const editor = page.getByRole("dialog");
	const card = editor
		.locator('[data-tuning-current] [data-slot="card"][data-size="default"]')
		.first();
	await expect(card).toHaveCSS("padding-top", "16px");
	const slider = editor.getByRole("slider", { name: "默认尺寸留白（px）" });
	await slider.press("Enter");
	const input = editor.getByRole("textbox", { name: "默认尺寸留白（px）数值" });
	await input.fill("22");
	await input.press("Enter");
	await expect(card).toHaveCSS("padding-top", "22px");
	await button(page, "撤销参数修改").click();
	await expect(card).toHaveCSS("padding-top", "16px");
	await button(page, "重做参数修改").click();
	await expect(card).toHaveCSS("padding-top", "22px");
	const link = editor.getByRole("link", { name: "全局设计规范页" });
	const popup = page.waitForEvent("popup");
	await link.click();
	const studio = await popup;
	await expect(studio).toHaveURL(/\/zh\/themes\/studio\/?$/);
	await expect(canvas(studio).locator("[data-showcase=form]")).toBeVisible();
	await studio.close();
	await expect(card).toHaveCSS("padding-top", "22px");
	await noGutter(
		editor
			.locator('[data-slot="scroll-area-viewport"]')
			.filter({ has: page.getByRole("slider", { name: "默认尺寸留白（px）" }) })
	);
});
test("custom colors, motion and material affect real scenes and overlay layers without clipping the review list", async ({
	page,
}) => {
	await setup(page);
	const frame = canvas(page);
	async function custom(key: string, hex: string) {
		await allTokens(page);
		await search(page).fill("--" + key);
		const trigger = field(page, "light." + key)
			.locator("[data-slot=color-picker] button")
			.first();
		await trigger.click();
		const input = page
			.locator("[data-slot=color-picker-content]")
			.getByRole("textbox", { name: /十六进制/ });
		await input.fill(hex);
		await input.press("Enter");
		await page.keyboard.press("Escape");
		await expect(trigger).toBeFocused();
		await expect(trigger).toContainText(hex);
	}
	await custom("card", "#e1f3a4");
	await custom("background", "#cad3ef");
	await custom("popover", "#f7bbcf");
	const surface = frame.locator("[data-slot=card]").first();
	const original = await color(surface);
	await expect(surface).toHaveCSS("background-color", /oklch/);
	await previewContent(page, "设置");
	const settings = frame.locator("[data-slot=card]").first();
	await expect(settings).toBeVisible();
	await expect.poll(() => color(settings)).toBe(original);
	await page.getByRole("combobox", { name: "预览内容" }).click();
	await page.getByRole("option", { name: "我的问题" }).click();
	const issues = frame.locator('[style*="--issue-panel:"]').first();
	await expect
		.poll(() =>
			issues.evaluate((el) => getComputedStyle(el).getPropertyValue("--issue-panel").trim())
		)
		.toBe(await token(frame, "background"));
	await previewContent(page, "组件总览");
	await setNumber(page, "light.surface-opacity", 75);
	await setNumber(page, "light.surface-blur", 8);
	await setNumber(page, "light.motion-duration-interaction", 450);
	await expect(primary(frame)).toHaveCSS("transition-duration", "0.45s");
	await primary(frame).click();
	await expect(frame.getByRole("dialog")).toHaveCSS("backdrop-filter", "blur(8px)");
	await expect(frame.getByRole("dialog")).toHaveCSS("background-color", /0\.75/);
	await page.keyboard.press("Escape");
	await setNumber(page, "light.motion-duration-slow", 940);
	await previewContent(page, "状态矩阵");
	await button(frame, "播放").click();
	await expect(frame.locator(".track").nth(2)).toHaveCSS("transition-duration", "0.94s");
	await page.setViewportSize({ width: 320, height: 668 });
	await button(page, "审查更改").click();
	const dialog = page.getByRole("dialog");
	const list = dialog.getByRole("region", { name: "更改清单" });
	const footer = button(page, "导出 JSON");
	await expect(footer).toBeInViewport();
	await expect.poll(() => dialog.evaluate((node) => node.scrollHeight - node.clientHeight)).toBe(0);
	await expect
		.poll(() => list.evaluate((node) => node.scrollHeight - node.clientHeight))
		.toBeGreaterThan(0);
	const initial = await footer.boundingBox();
	await list.press("End");
	await expect.poll(() => list.evaluate((node) => node.scrollTop)).toBeGreaterThan(0);
	expect(await footer.boundingBox()).toEqual(initial);
	await noGutter(list);
});
test.describe("Touch", () => {
	test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
	test("changes the theme and tries a real action without moving the page", async ({ page }) => {
		await setup(page);
		const draft = canvas(page);
		const before = await color(primary(draft));
		await button(page, "主色 · 翡翠").tap();
		await expect.poll(() => color(primary(draft))).not.toBe(before);
		await primary(draft).tap();
		await expect(draft.getByRole("dialog")).toBeVisible();
		await expect(page.getByRole("dialog")).toHaveCount(0);
		await page.keyboard.press("Escape");
		await button(page, "预览选项").tap();
		await button(page, "撤销").tap();
		await expect.poll(() => color(primary(draft))).toBe(before);
		expect(await page.evaluate(() => [window.scrollX, window.scrollY])).toEqual([0, 0]);
	});
});
test("localized navigation keeps the Theme Studio entry and header controls in the viewport", async ({
	page,
}) => {
	for (const [path, width, title, menu] of [
		["/themes", 1024, "Theme Studio", /Toggle menu/],
		["/zh/themes", 360, "主题设计", /打开菜单/],
	] as const) {
		await page.setViewportSize({ width, height: 690 });
		await page.goto(path, { waitUntil: "networkidle" });
		const header = page.locator("header").first();
		const trigger = header.getByRole("button", { name: menu });
		await expect(trigger).toBeVisible();
		const clipped = await header.evaluate((node) =>
			Array.from(node.querySelectorAll("a,button")).some((el) => {
				const rect = el.getBoundingClientRect();
				return rect.width > 0 && (rect.left < 0 || rect.right > window.innerWidth);
			})
		);
		expect(clipped).toBe(false);
		await trigger.click();
		const viewport = page
			.locator('[data-slot="popover-content"] [data-slot="scroll-area-viewport"]')
			.first();
		await expect(viewport).toBeVisible();
		await noGutter(viewport);
		const link = viewport.getByRole("link", { name: title, exact: true });
		await expect(link).toHaveAttribute("href", path + "/studio");
		await expect(link).toBeInViewport();
		await viewport.press("End");
		await expect.poll(() => viewport.evaluate((n) => n.scrollTop)).toBeGreaterThan(0);
		await page.keyboard.press("Escape");
		await expect(trigger).toBeFocused();
		await trigger.click();
		await link.click();
		await expect(canvas(page).locator("[data-showcase]")).toHaveCount(4);
		await expect(panel(page).locator("[data-parameter]")).toHaveCount(7);
		await previewContent(page, path.startsWith("/zh") ? "组件总览" : "Components");
		await expect(canvas(page).locator("[data-showcase]")).toHaveCount(7);
	}
});
