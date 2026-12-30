import { test, expect, type Locator, type Page } from "@playwright/test";

const action = (root: Locator, name: string) => root.getByRole("button", { name, exact: true });
const row = (root: Locator, key: string) => root.locator(`[data-component-parameter="${key}"]`);
const current = (root: Locator) => root.locator("[data-tuning-current]");
const toggle = (root: Locator, name: string) =>
	root.getByRole("switch", { name, exact: true }).click();
const dark = (root: Locator) => root.getByRole("radio", { name: "深色", exact: true }).click();
const color = (node: Locator) => node.evaluate((el) => getComputedStyle(el).backgroundColor);

async function open(page: Page, slug: string) {
	await page.goto("/zh/docs/components/" + slug + "?playground=1");
	const root = page.locator(`[data-playground="${slug}"]`);
	await expect(root.locator("[data-design-groups]")).toBeVisible();
	return root;
}
async function expand(root: Locator, name: string) {
	const button = action(root, name);
	await button.press("Enter");
	await expect(button).toHaveAttribute("aria-expanded", "true");
}
async function choose(combo: Locator, name: string) {
	await combo.click();
	const options = combo.page().getByRole("listbox");
	await expect(options).toHaveCount(1);
	await options.getByRole("option", { name, exact: true }).click();
	await expect(options).toHaveCount(0);
}
async function select(root: Locator, key: string, name: string) {
	await choose(row(root, key).getByRole("combobox"), name);
}
async function number(root: Locator, key: string, value: number) {
	const area = row(root, key);
	const slider = area.getByRole("slider");
	await slider.press("Enter");
	const input = area.getByRole("textbox");
	await input.fill(String(value));
	await input.press("Enter");
	await expect(slider).toHaveAttribute("aria-valuenow", String(value));
}

test("Card keeps search local and reflects typography, live palette, layout, cover and settings", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1320, height: 860 });
	const root = await open(page, "card");
	const card = current(root).locator('[data-slot="card"]');
	const title = card.locator('[data-slot="card-title"]');
	await expand(root, "外观与边框");
	await select(root, "surface", "主色");
	const chip = row(root, "surface").locator('[role=combobox] span[style*="background"]').first();
	await expect.poll(() => color(card)).toBe(await color(chip));
	await number(root, "opacity", 77);
	await expect(card).toHaveCSS("opacity", "0.77");
	await dark(root);
	await expect.poll(async () => (await color(card)) === (await color(chip))).toBe(true);
	await action(root, "重置外观与边框").click();
	await expect(card).toHaveCSS("opacity", "1");
	await action(root, "查找参数").click();
	const search = root.getByRole("textbox", { name: "搜索当前参数" });
	await expect(search).toBeFocused();
	await search.fill("标题字号");
	await expect(root.locator("[data-component-parameter]")).toHaveCount(1);
	await select(root, "titleSize", "xl");
	await expect(title).toHaveCSS("font-size", "20px");
	await search.fill("weight");
	await select(root, "titleWeight", "粗体 · 700");
	await expect(title).toHaveCSS("font-weight", "700");
	await search.press("Escape");
	await expect(action(root, "查找参数")).toBeFocused();
	await expect(action(root, "外观与边框")).toHaveAttribute("aria-expanded", "true");
	await expand(root, "分区与内边距");
	await select(root, "bodyPadding", "24 px");
	await expect(card.locator('[data-slot="card-content"]')).toHaveCSS("padding-left", "24px");
	await toggle(root, "封面");
	await expand(root, "封面图片");
	await number(root, "coverHeight", 140);
	await expect(card.locator("img")).toHaveCSS("height", "140px");
	await choose(root.getByRole("combobox", { name: "卡片尺寸" }), "设置卡片");
	await expand(root, "设置卡片");
	await number(root, "settingsX", 22);
	await expect(card).toHaveCSS("padding-left", "22px");
	await expect(row(root, "surface")).toHaveCount(0);
	await action(root, "重置组件参数").click();
	await expect(card).not.toHaveCSS("padding-left", "22px");
});

test("Button distinguishes size-specific glyphs and the variant's interactive states", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1180, height: 812 });
	const root = await open(page, "button");
	const primary = current(root).locator('[data-variant="default"]');
	const secondary = current(root).locator('[data-variant="secondary"]');
	const original = await color(primary),
		other = await color(secondary);
	await expand(root, "文字与图标");
	await number(root, "default.iconSize", 20);
	await expect(primary.locator("svg")).toHaveCSS("width", "20px");
	await expect(action(current(root), "发送").locator("svg")).toHaveCSS("height", "20px");
	await number(root, "default.iconInset", 16);
	await expect(primary).toHaveCSS("padding-left", "16px");
	await expand(root, "默认 · 外观");
	await select(root, "variant.default.baseSurface", "危险");
	await expect.poll(() => color(primary)).not.toBe(original);
	const rest = await color(primary);
	await expect.poll(() => color(secondary)).toBe(other);
	await expand(root, "默认 · 悬停与按下");
	await select(root, "variant.default.hoverSurface", "透明");
	await select(root, "variant.default.pressedSurface", "弱化背景");
	await primary.hover();
	await expect(primary).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
	await page.mouse.down();
	await expect(primary).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
	await page.mouse.up();
	await expand(root, "交互与动效");
	await number(root, "disabledOpacity", 40);
	await number(root, "busyOpacity", 73);
	await number(root, "pressOpacity", 65);
	await expand(root, "预览选项");
	await toggle(root, "预览禁用状态");
	await expect(primary).toBeDisabled();
	await expect(primary).toHaveCSS("opacity", "0.4");
	await toggle(root, "预览禁用状态");
	await toggle(root, "加载中");
	await expect(primary).toHaveAttribute("aria-busy", "true");
	await expect(primary).toHaveCSS("opacity", "0.73");
	await toggle(root, "加载中");
	await choose(root.getByRole("combobox", { name: "试用状态" }), "选中");
	await expect(primary).toHaveCSS("opacity", "0.65");
	await expect.poll(() => color(primary)).not.toBe(rest);
	await choose(root.getByRole("combobox", { name: "编辑变体" }), "次要");
	await expand(root, "次要 · 外观");
	await expect(row(root, "variant.default.baseSurface")).toHaveCount(0);
	await select(root, "variant.secondary.baseInk", "危险");
	await expect(row(root, "variant.secondary.baseInk")).toHaveAttribute("data-changed", "true");
	await dark(root);
	await expect(primary).toHaveCSS("opacity", "0.65");
});
async function alpha(canvas: Locator) {
	return canvas.evaluate((el: HTMLCanvasElement) => {
		const ctx = el.getContext("2d")!;
		const data = ctx.getImageData(0, 0, el.width, el.height).data;
		let count = 0;
		for (let i = 3; i < data.length; i += 16) count += data[i]!;
		return count;
	});
}
test("Edge Aura maps conditional stops, motion modes, live canvas pixels and an isolated viewport", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1200, height: 820 });
	const root = await open(page, "edge-aura");
	await expect(action(root, "主题色标")).toHaveCount(0);
	await select(root, "palette", "自定义 · 主题色标");
	await expand(root, "主题色标");
	await number(root, "stop1At", 18);
	await select(root, "stop1", "危险");
	const canvas = current(root).locator("canvas");
	await expect.poll(() => alpha(canvas)).toBeGreaterThan(0);
	await expand(root, "流动高光");
	await expect(row(root, "highlightArc")).toHaveCount(0);
	await select(root, "highlight", "开启");
	await number(root, "highlightArc", 145);
	await number(root, "highlightPeriod", 3.5);
	await expand(root, "旋转与入场");
	await select(root, "originMode", "指定坐标");
	await number(root, "originX", 117);
	await number(root, "originY", 9);
	await action(root, "重播入场").click();
	await expand(root, "轮廓与边缘");
	await number(root, "inset", 12);
	await expand(root, "画布与性能");
	await select(root, "seedMode", "固定");
	await number(root, "seed", 303);
	await select(root, "throttle", "关闭");
	await expect(row(root, "fps")).toHaveCount(0);
	await select(root, "mode", "整个视口");
	const frame = current(root).frameLocator('[data-preview-frame="edge-aura"]');
	const frameCanvas = frame.locator("canvas");
	await expect(canvas).toHaveCount(0);
	await expect(frameCanvas).toBeVisible();
	await expect.poll(() => alpha(frameCanvas)).toBeGreaterThan(0);
	await expect(frameCanvas.locator("..")).toHaveCSS("position", "fixed");
	await expect
		.poll(() =>
			frameCanvas.evaluate((el) => Math.abs(el.getBoundingClientRect().width - window.innerWidth))
		)
		.toBeLessThanOrEqual(1);
	await dark(root);
	await expect(frame.locator("html")).toHaveClass(/dark/);
	await frame.getByRole("button", { name: "保存脉冲" }).click();
	await action(root, "版本与备份").click();
	const code = root.locator("code");
	for (const snippet of [
		'mode="viewport"',
		"quiescentFps={false}",
		"seed: 303",
		'kindleOrigin={{"x":117,"y":9}}',
		"[0.18,",
		'"arcDeg":145',
		'"periodS":3.5',
		"inset: 12",
		'background: "dark"',
	])
		await expect(code).toContainText(snippet);
	await page.keyboard.press("Escape");
	await select(root, "mode", "容器");
	await expect.poll(() => alpha(canvas)).toBeGreaterThan(0);
	await expect(current(root).locator("iframe")).toHaveCount(0);
});

test("Issue Composer renders custom regions and scrolls only inside the editable area and menus", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1460, height: 906 });
	const root = await open(page, "issue-composer");
	const frame = current(root).frameLocator("[data-preview-frame]");
	const title = frame.locator(".composer-title");
	await title.fill("Not part of a theme");
	await expand(root, "窗体与展开");
	await number(root, "height", 346);
	const win = frame.locator(".composer-window");
	await expect(frame.locator(".composer-form")).toHaveCSS("height", "346px");
	// The original dialog border is a 0.5 CSS px hairline snapped to one device pixel.
	await expect(win).toHaveCSS("border-top-width", "1px");
	await expect(win).toHaveCSS("height", "348px");
	await expand(root, "外观与遮罩");
	await select(root, "borderWidth", "无");
	await expect(win).toHaveCSS("height", "346px");
	await expect(frame.locator(".composer-form")).toHaveCSS("height", "346px");
	await expand(root, "标题栏");
	await number(root, "headerHeight", 68);
	await expect(frame.locator(".composer-header")).toHaveCSS("height", "68px");
	await expand(root, "问题标题");
	await select(root, "titleWeight", "粗体 · 700");
	await expect(title).toHaveCSS("font-weight", "700");
	await expand(root, "属性按钮");
	await number(root, "chipHeight", 36);
	await number(root, "chipIcon", 16);
	const priority = frame.getByRole("button", { name: /^优先级 ·/ });
	await expect(priority).toHaveCSS("height", "36px");
	await expect(priority.locator('> [aria-hidden="true"]')).toHaveCSS("width", "16px");
	await expect(frame.locator(".composer-choice svg")).toHaveCSS("height", "16px");
	await expand(root, "状态与优先级菜单");
	await number(root, "menuWidth", 270);
	await number(root, "menuHeight", 104);
	await number(root, "rowHeight", 40);
	await priority.click();
	const menu = frame.locator(".composer-menu");
	const menuViewport = menu.locator('[data-slot="scroll-area-viewport"]');
	await expect(menu).toHaveCSS("width", "270px");
	await expect(menu.locator(".composer-row").first()).toHaveCSS("min-height", "40px");
	await expect(menu.locator(".composer-list")).toHaveCSS("max-height", "104px");
	await expect
		.poll(() =>
			menuViewport.evaluate(
				(n) => n.scrollHeight > n.clientHeight && n.clientWidth === n.offsetWidth
			)
		)
		.toBe(true);
	const filter = menu.locator("input");
	await expect(filter).toBeFocused();
	for (let i = 0; i < 4; i++) await filter.press("ArrowDown");
	await expect.poll(() => menuViewport.evaluate((n) => n.scrollTop)).toBeGreaterThan(0);
	await filter.press("Escape");
	await expect(priority).toBeFocused();
	await expand(root, "创建按钮");
	await number(root, "submitHeight", 36);
	await expect(frame.locator(".composer-create")).toHaveCSS("height", "36px");
	await dark(root);
	const footer = frame.locator(".composer-footer");
	const viewport = frame.locator('.composer-scroll > [data-slot="scroll-area-viewport"]');
	const pos = (await footer.boundingBox())!.y;
	await frame.getByLabel("描述", { exact: true }).fill("Description\n".repeat(60));
	await expect
		.poll(() =>
			viewport.evaluate((n) => n.scrollHeight > n.clientHeight && n.clientWidth === n.offsetWidth)
		)
		.toBe(true);
	await viewport.evaluate((n) => {
		n.scrollTop = n.scrollHeight;
	});
	await expect(priority).toBeInViewport();
	expect((await footer.boundingBox())!.y).toBeCloseTo(pos, 0);
	await action(root, "版本与备份").click();
	const code = root.locator("code");
	await expect(code).toContainText('--issue-composer-title-weight="700"');
	await expect(code).toContainText('--issue-composer-row-height="40px"');
	await expect(code).not.toContainText("Not part of a theme");
});
for (const slug of ["card", "button", "issue-composer", "edge-aura"]) {
	test(
		slug + " keeps both panes in view when using the last controls on a phone",
		async ({ page }) => {
			await page.setViewportSize({ width: 360, height: 754 });
			await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
			const root = await open(page, slug);
			const preview = root.getByRole("region", { name: "预览", exact: true });
			const controls = root.getByRole("region", { name: "调参区", exact: true });
			// Common adjustments share one line even with the phone's shorter preview pane.
			const common = controls.locator("[data-component-parameter]:visible");
			expect(await common.count()).toBeLessThanOrEqual(5);
			const numeric = common.filter({ has: page.getByRole("slider") });
			expect(await numeric.count()).toBeGreaterThan(0);
			for (const row of await numeric.all()) {
				const [label, track, value] = await Promise.all([
					row.locator(":scope > div").first().boundingBox(),
					row.locator("[data-slot=slider]").boundingBox(),
					row.getByRole("textbox").boundingBox(),
				]);
				expect(track!.x - (label!.x + label!.width)).toBeGreaterThanOrEqual(7.5);
				expect(value!.x - (track!.x + track!.width)).toBeGreaterThanOrEqual(7.5);
				expect(track!.width).toBeGreaterThanOrEqual(72);
			}
			const first = await preview.boundingBox();
			expect(first!.y).toBeGreaterThan(0);
			const triggers = controls.locator("[data-design-section] [data-slot=accordion-trigger]");
			const count = await triggers.count();
			expect(count).toBeGreaterThan(3);
			for (let i = 0; i < count; i++) {
				const trigger = triggers.nth(i);
				await trigger.press("Enter");
				await expect(trigger).toHaveAttribute("aria-expanded", "true");
			}
			await triggers.last().evaluate((el) => el.scrollIntoView({ block: "start" }));
			const last = controls.locator("[data-component-parameter]").last();
			await expect(last).toBeInViewport();
			expect(await preview.boundingBox()).toEqual(first);
			expect((await controls.boundingBox())!.y).toBeGreaterThanOrEqual(
				first!.y + first!.height - 1
			);
			const dimensions = () =>
				root.evaluate((dialog) =>
					[
						dialog,
						...dialog.querySelectorAll(
							'[data-component-parameter],[data-slot="scroll-area-viewport"]'
						),
					]
						.filter((n) => n.clientWidth > 0 && n.scrollWidth > n.clientWidth + 2)
						.map((n) => n.getAttribute("data-component-parameter") ?? n.getAttribute("aria-label"))
				);
			await expect.poll(dimensions).toEqual([]);
			await expect.poll(() => controls.evaluate((n) => n.scrollTop)).toBeGreaterThan(0);
			expect(await controls.evaluate((n) => n.clientWidth === n.offsetWidth)).toBe(true);
			await root.getByRole("radio", { name: "浅色", exact: true }).click();
			await expect(preview).toBeInViewport();
			if (slug === "edge-aura")
				await expect(preview.getByText("已跟随系统减弱动态效果")).toBeVisible();
		}
	);
}
test("Issue Composer can preview the expanded limits beyond the current browser dimensions", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1024, height: 740 });
	const root = await open(page, "issue-composer");
	const enter = root.getByRole("combobox", { name: "预览尺寸", exact: true });
	const frame = current(root).frameLocator("[data-preview-frame]");
	const win = frame.locator(".composer-window");
	const title = frame.getByLabel("标题", { exact: true });
	await title.fill("Local test");
	await expand(root, "窗体与展开");
	await number(root, "expandedWidth", 1190);
	await number(root, "expandedHeight", 1160);
	await choose(enter, "大屏 · 1920 × 1440");
	await frame.getByRole("button", { name: "展开编辑区", exact: true }).click();
	await expect(win).toHaveCSS("width", "1190px");
	await expect(frame.locator(".composer-form")).toHaveCSS("height", "1160px");
	await expect(win).toHaveCSS("height", "1162px");
	await choose(enter, "手机 · 390 × 844");
	await expect(win).toHaveCSS("width", "366px");
	await expect(frame.locator("html")).toHaveCSS("width", "390px");
	await choose(enter, "跟随画布");
	await expect(title).toHaveValue("Local test");
	await expect(win).toHaveAttribute("data-expanded", "true");
});
test("Button balances type and icons with the height in one undoable change", async ({ page }) => {
	const root = await open(page, "button");
	const slider = row(root, "default.height").getByRole("slider");
	await slider.press("Home");
	const minimum = await slider.getAttribute("aria-valuenow");
	await expand(root, "文字与图标");
	await number(root, "default.iconSize", 22);
	const larger = await slider.getAttribute("aria-valuenow");
	expect(Number(larger)).toBeGreaterThan(Number(minimum));
	await select(root, "default.textSize", "xl");
	const button = current(root).locator('[data-variant="default"]');
	await expect.poll(() => button.evaluate((el) => el.scrollHeight <= el.clientHeight)).toBe(true);
	expect(Number(await slider.getAttribute("aria-valuenow"))).toBeGreaterThan(Number(larger));
	await action(root, "撤销参数修改").click();
	await expect(slider).toHaveAttribute("aria-valuenow", larger!);
	await action(root, "撤销参数修改").click();
	await expect(slider).toHaveAttribute("aria-valuenow", minimum!);
	await expand(root, "预览选项");
	await choose(root.getByRole("combobox", { name: "试用形状" }), "胶囊");
	await expect(row(root, "radius")).toHaveCount(0);
	await choose(root.getByRole("combobox", { name: "试用形状" }), "自动形状");
	await expect(row(root, "radius")).toBeVisible();
});
test("Button normalizes linked dimensions before storing an imported design", async ({ page }) => {
	const root = await open(page, "button");
	const versions = () =>
		page.evaluate(() => JSON.parse(localStorage.getItem("valar.button-styles.v2") ?? "[]"));
	await action(root, "版本与备份").click();
	await root.getByRole("textbox", { name: "Button 版本名称" }).fill("First");
	await action(root, "保存版本").click();
	await expect(root.getByRole("status")).toContainText("First");
	const [original] = await versions();
	const overrides = { "default.height": 16, "default.textSize": "xl", "default.iconSize": 22 };
	await root.getByLabel("导入 Button 版本", { exact: true }).setInputFiles({
		name: "button.json",
		mimeType: "application/json",
		buffer: Buffer.from(JSON.stringify({ ...original, name: "Second", overrides })),
	});
	await expect(root.getByRole("status")).toContainText("Second");
	const height = Number(
		await row(root, "default.height").getByRole("slider").getAttribute("aria-valuenow")
	);
	expect(height).toBeGreaterThan(22);
	const [first, second] = await versions();
	expect(first).toEqual(original);
	expect(second.overrides).toEqual({ ...overrides, "default.height": height });
	await expect(current(root).locator('[data-variant="default"]')).toHaveCSS(
		"height",
		height + "px"
	);
	await action(root, "撤销参数修改").click();
	await expect(row(root, "default.height").getByRole("slider")).toHaveAttribute(
		"aria-valuenow",
		String(original.baseline["default.height"])
	);
});
test("Issue Composer keeps keyboard focus on a control when its preview mounts later", async ({
	page,
}) => {
	await page.setViewportSize({ width: 360, height: 754 });
	const root = page.locator('[data-playground="issue-composer"]');
	const trigger = action(root, "外观与遮罩");
	// Hold the preview request until a keyboard user has reached the controls.
	await page.route(
		"**/issue-composer-preview",
		async (route) => {
			await trigger.focus();
			await route.continue();
		},
		{ times: 1 }
	);
	await page.goto("/zh/docs/components/issue-composer?playground=1", {
		waitUntil: "domcontentloaded",
	});
	const iframe = current(root).locator('[data-preview-frame="issue-composer"]');
	const frame = iframe.contentFrame();
	const title = frame.getByLabel("标题", { exact: true });
	await expect(title).toBeVisible();
	await expect(iframe).not.toHaveAttribute("data-preview-applied", "0");
	await expect(trigger).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(trigger).toHaveAttribute("aria-expanded", "true");
	await title.focus();
	await page.keyboard.press("Escape");
	const reopen = frame.getByRole("button", { name: "新建问题", exact: true });
	await expect(reopen).toBeFocused();
	await reopen.press("Enter");
	await expect(title).toBeFocused();
});
// A schema entry is useful only if someone can reach its control. Compare the real rendered
// inputs with the saved version, including fields behind a size, layout or nested display mode.
for (const [slug, title] of [
	["card", "Card"],
	["button", "Button"],
	["edge-aura", "Edge Aura"],
	["issue-composer", "Issue Composer"],
] as const) {
	test(title + " exposes a usable control for every saved design field", async ({ page }) => {
		await page.setViewportSize({ width: 1320, height: 800 });
		await page.emulateMedia({ reducedMotion: "reduce" });
		const root = await open(page, slug);
		const inspector = root.getByRole("region", { name: "调参区", exact: true });
		await expect
			.poll(() => inspector.evaluate((n) => n.scrollHeight - n.clientHeight))
			.toBeLessThanOrEqual(1);
		await action(root, "版本与备份").click();
		await root.getByRole("textbox", { name: title + " 版本名称" }).fill("Inventory");
		await action(root, "保存版本").click();
		// Saving can finish while the independent preview is still announcing its load.
		await expect(root.getByRole("status").filter({ hasText: "已保存" })).toContainText("Inventory");
		const expected = await page.evaluate((name) => {
			const entry = JSON.parse(localStorage.getItem("valar." + name + "-styles.v2")!)[0];
			return Object.keys(entry.baseline).sort();
		}, slug);
		const keys = new Set<string>();
		async function recordVisible() {
			const enabled = root.locator(
				'[data-component-parameter] :is([role="slider"],[role="combobox"]):visible:not(:disabled):not([aria-disabled=true])'
			);
			for (const k of await enabled.evaluateAll((els) =>
				els.map((el) =>
					el.closest("[data-component-parameter]")!.getAttribute("data-component-parameter")!
				)
			))
				keys.add(k);
		}
		async function collect() {
			await recordVisible();
			const groups = root.locator("[data-design-section]");
			for (const group of await groups.all()) {
				// Each disclosure replaces the last one. Count only fields reached when open.
				const trigger = group.locator('[data-slot="accordion-trigger"]');
				if ((await trigger.getAttribute("aria-expanded")) !== "true") {
					await trigger.press("Enter");
					await expect(trigger).toHaveAttribute("aria-expanded", "true");
				}
				await expect(
					groups.locator('[data-slot="accordion-trigger"][aria-expanded=true]')
				).toHaveCount(1);
				await recordVisible();
			}
		}
		const switchMode = (label: string, value: string) =>
			choose(root.getByRole("combobox", { name: label, exact: true }), value);
		await collect();
		if (slug === "card") {
			await toggle(root, "封面");
			await toggle(root, "操作栏");
			await collect();
			for (const size of ["小尺寸", "设置卡片"]) {
				await switchMode("卡片尺寸", size);
				await collect();
			}
		}
		if (slug === "button") {
			await toggle(root, "预览全部尺寸");
			for (const size of ["特小", "小", "大"]) {
				await switchMode("按钮尺寸", size);
				await expand(root, "文字与图标");
				await recordVisible();
				await action(root, "文字与图标").press("Enter");
			}
			for (const variant of ["描边", "次要", "幽灵", "危险", "链接"]) {
				await switchMode("编辑变体", variant);
				await collect();
			}
		}
		if (slug === "edge-aura") {
			await select(root, "palette", "自定义 · 主题色标");
			for (const [group, key, value] of [
				["光芯与光晕", "whitenMode", "自定义"],
				["配色与合成", "normalize", "自定义"],
				["流动高光", "highlight", "开启"],
				["旋转与入场", "originMode", "指定坐标"],
				["画布与性能", "seedMode", "固定"],
			] as const) {
				await expand(root, group);
				await select(root, key, value);
			}
			await collect();
		}
		expect([...keys].sort()).toEqual(expected);
	});
}
test("Edge Aura fades into a dark surface across corner joins and wide cores", async ({ page }) => {
	await page.setViewportSize({ width: 1340, height: 860 });
	const root = await open(page, "edge-aura");
	await dark(root);
	await action(root, "暂停").click();
	await expand(root, "画布与性能");
	await select(root, "seedMode", "固定");
	await number(root, "band", 104);
	await expand(root, "流动高光");
	await select(root, "highlight", "开启");
	const canvas = current(root).locator("canvas");
	const levels = () =>
		canvas.evaluate((el: HTMLCanvasElement) => {
			const { width: w, height: h } = el;
			const rgba = el.getContext("2d")!.getImageData(0, 0, w, h).data;
			const a = (x: number, y: number) => rgba[4 * (w * y + x) + 3]!;
			// The inside fringe should fade to transparent. Look for a hard step in any direction,
			// including where the corner contribution meets the normal straight-edge profile.
			let cut = 0;
			for (let y = 24; y < h - 24; y++)
				for (let x = 24; x < w - 24; x++) {
					if (!a(x, y)) cut = Math.max(cut, a(x - 1, y), a(x + 1, y), a(x, y - 1), a(x, y + 1));
				}
			const x = Math.floor(w / 2);
			return { cut, edge: a(x, 2), coreJump: a(x, 8) - a(x, 9), last: a(x, 7) };
		});
	await expect.poll(async () => (await levels()).edge).toBeGreaterThan(60);
	expect((await levels()).cut).toBeLessThanOrEqual(3);
	await expand(root, "光芯与光晕");
	await number(root, "coreSigmaBase", 6);
	await number(root, "coreSigmaVar", 0);
	expect((await levels()).coreJump).toBeLessThan(36);
	await expand(root, "轮廓与边缘");
	await number(root, "inset", 30);
	await number(root, "band", 8);
	await expect(row(root, "inset").getByRole("slider")).toHaveAttribute("aria-valuenow", "3");
	expect((await levels()).last).toBe(0);
});
test("Button keeps one set of controls when comparing all four sizes", async ({ page }) => {
	await page.setViewportSize({ width: 1320, height: 800 });
	await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
	const root = await open(page, "button");
	const controls = root.getByRole("region", { name: "调参区", exact: true });
	const canvas = current(root);
	const size = root.getByRole("combobox", { name: "按钮尺寸", exact: true });
	const panel = root.getByTestId("button-dials");
	const sample = (id: string) => canvas.locator(`[data-variant="default"][data-size="${id}"]`);
	const all = root.getByRole("switch", { name: "预览全部尺寸" });
	await choose(size, "小");
	await all.press("Space");
	await expect(all).toHaveAttribute("aria-checked", "true");
	await expect(panel.getByRole("slider")).toHaveCount(3);
	await expect(panel.locator("[data-component-parameter]:visible")).toHaveCount(4);
	await expect(panel.locator('[data-component-parameter="sm.height"]')).toBeVisible();
	await expect(panel.getByText("高度", { exact: true })).toBeVisible();
	await expect(controls.getByRole("switch", { name: "预览禁用状态" })).toHaveCount(0);
	await expect(controls.getByText("圆角基数", { exact: true })).toBeHidden();
	await expect(controls.getByRole("link", { name: "全局设计规范页" })).toBeVisible();
	for (const [id, h] of [
		["xs", 24],
		["sm", 28],
		["default", 32],
		["lg", 36],
	] as const) {
		await expect(sample(id)).toHaveCSS("height", h + "px");
	}
	// Keep the whole initial inspector in view at the size of the reported 330 px panel.
	await expect
		.poll(() => controls.evaluate((e) => e.scrollHeight - e.clientHeight))
		.toBeLessThanOrEqual(1);
	await number(root, "sm.height", 38);
	await expect(sample("sm")).toHaveCSS("height", "38px");
	await expect(sample("default")).toHaveCSS("height", "32px");
	await expand(root, "文字与图标");
	await expect(
		panel.locator("[data-design-section] [data-component-parameter]:visible")
	).toHaveCount(6);
	await number(root, "sm.iconSize", 17);
	await choose(size, "默认");
	await expect(panel.getByRole("slider", { name: "小 · 高度（px）", exact: true })).toHaveCount(0);
	await expect(row(root, "default.height").getByRole("slider")).toHaveAttribute(
		"aria-valuenow",
		"32"
	);
	await number(root, "default.height", 44);
	await expect(sample("default")).toHaveCSS("height", "44px");
	await expect(sample("sm")).toHaveCSS("height", "38px");
	await choose(size, "小");
	await expect(row(root, "sm.iconSize").getByRole("slider")).toHaveAttribute("aria-valuenow", "17");
	await expand(root, "交互与动效");
	await expect(action(root, "文字与图标")).toHaveAttribute("aria-expanded", "false");
	await expect(row(root, "sm.iconSize")).toBeHidden();
	await all.press("Space");
	await expect(sample("default")).toHaveCount(0);
	await expect(sample("sm")).toHaveCSS("height", "38px");
	await action(root, "撤销参数修改").click();
	await all.press("Space");
	await expect(sample("default")).toHaveCSS("height", "32px");
	await expect(sample("sm")).toHaveCSS("height", "38px");
	await expect(action(root, "交互与动效")).toHaveAttribute("aria-expanded", "true");
});

test("Button keeps the selected column in view on a phone and restores every variant on a wide canvas", async ({
	page,
}) => {
	await page.setViewportSize({ width: 360, height: 754 });
	await page.emulateMedia({ reducedMotion: "reduce" });
	const root = await open(page, "button");
	const canvas = current(root);
	await toggle(root, "预览全部尺寸");
	await choose(root.getByRole("combobox", { name: "编辑变体" }), "链接");
	const links = canvas.locator('[data-variant="link"]');
	await expect(links).toHaveCount(4);
	for (const link of await links.all()) await expect(link).toBeInViewport({ ratio: 1 });
	await expect(canvas.locator('[data-variant="ghost"]:visible')).toHaveCount(0);
	await expect(canvas.locator('[data-size^="icon"]:visible')).toHaveCount(4);
	await choose(root.getByRole("combobox", { name: "按钮尺寸" }), "大");
	await number(root, "lg.height", 54);
	const active = canvas.locator("[data-size=lg][data-variant=link]");
	await expect(active).toHaveCSS("height", "54px");
	await expect(active).toBeInViewport({ ratio: 1 });
	await page.setViewportSize({ width: 1440, height: 930 });
	await expect(canvas.locator('[data-variant="ghost"]:visible')).toHaveCount(4);
	await expect(canvas.getByRole("button")).toHaveCount(28);
	await expect(active).toHaveCSS("height", "54px");
	await expect(root.getByTestId("button-dials").getByRole("slider")).toHaveCount(3);
});

test("English controls retain labels, search scope and room for numeric edits", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1280, height: 800 });
	await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
	await page.goto("/docs/components/button?playground=1");
	const root = page.locator('[data-playground="button"]');
	await toggle(root, "Preview all sizes");
	await choose(root.getByRole("combobox", { name: "Button size", exact: true }), "Extra small");
	await expect(row(root, "xs.height").getByText("Height", { exact: true })).toBeVisible();
	await expect(
		row(root, "xs.height").getByRole("slider", { name: "Extra small · Height (px)" })
	).toBeVisible();
	await number(root, "xs.paddingX", 14);
	await expect(
		row(root, "xs.paddingX").getByRole("button", { name: /Reset Extra small/ })
	).toBeVisible();
	await action(root, "Find a parameter").click();
	const search = root.getByRole("textbox", { name: "Search current parameters" });
	await search.fill("iconSize");
	await expect(root.locator("[data-component-parameter]")).toHaveCount(1);
	await expect(row(root, "xs.iconSize")).toBeVisible();
	await search.press("Escape");
	await expect(action(root, "Find a parameter")).toBeFocused();
	await expect(row(root, "xs.paddingX").getByRole("slider")).toHaveAttribute("aria-valuenow", "14");
});
test("An animated change of long sections keeps the next heading and first control in view", async ({
	page,
}) => {
	await page.setViewportSize({ width: 360, height: 754 });
	await page.emulateMedia({ reducedMotion: "no-preference" });
	const root = await open(page, "issue-composer");
	const panel = root.getByRole("region", { name: "调参区", exact: true });
	const canvas = root.getByRole("region", { name: "预览", exact: true });
	const initial = await canvas.boundingBox();
	const triggers = panel.locator('[data-slot="accordion-trigger"]');
	const settle = async () => {
		await panel.evaluate(async (el) => {
			const panels = Array.from(el.querySelectorAll('[data-slot="accordion-content"]'));
			await Promise.allSettled(panels.flatMap((n) => n.getAnimations().map((a) => a.finished)));
		});
	};
	await triggers.first().focus();
	await triggers.first().press("Enter");
	await expect(triggers.first()).toHaveAttribute("aria-expanded", "true");
	await settle();
	await triggers.first().press("ArrowDown");
	await expect(triggers.nth(1)).toBeFocused();
	for (const index of [1, 2, 5, 6, 7, 8]) {
		const trigger = triggers.nth(index);
		await trigger.evaluate((el) => el.scrollIntoView({ block: "center" }));
		if (index === 1) await trigger.press("Space");
		else await trigger.click();
		await expect(trigger).toHaveAttribute("aria-expanded", "true");
		await settle();
		await expect(trigger).toBeInViewport({ ratio: 0.98 });
		const section = panel.locator("[data-design-section]").nth(index);
		await expect(section.locator("[data-component-parameter]").first()).toBeInViewport({
			ratio: 0.98,
		});
		await expect(panel.locator('[data-slot="accordion-trigger"][aria-expanded=true]')).toHaveCount(
			1
		);
	}
	expect(await canvas.boundingBox()).toEqual(initial);
});

test("Switching variants preserves the open group but keeps its values separate", async ({
	page,
}) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	const root = await open(page, "button");
	const variant = root.getByRole("combobox", { name: "编辑变体" });
	await expand(root, "默认 · 外观");
	await select(root, "variant.default.baseSurface", "主色");
	await choose(variant, "次要");
	await expect(action(root, "次要 · 外观")).toHaveAttribute("aria-expanded", "true");
	await expect(row(root, "variant.default.baseSurface")).toHaveCount(0);
	await expect(row(root, "variant.secondary.baseSurface")).toBeVisible();
	await expect(row(root, "variant.secondary.baseSurface")).not.toHaveAttribute(
		"data-changed",
		"true"
	);
	await choose(variant, "默认");
	await expect(row(root, "variant.default.baseSurface")).toHaveAttribute("data-changed", "true");
	await action(root, "重置默认 · 外观").click();
	await expect(row(root, "variant.default.baseSurface")).not.toHaveAttribute(
		"data-changed",
		"true"
	);
});
