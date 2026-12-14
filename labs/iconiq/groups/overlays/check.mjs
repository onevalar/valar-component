import { mkdirSync } from "node:fs";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

const SLUGS = [
	"alert-dialog",
	"context-menu",
	"dialog",
	"drawer",
	"dropdown",
	"hover-card",
	"popover",
	"tooltip",
];

const BASE_URL = process.env.LABS_URL || "http://127.0.0.1:5238/";
const CAPTURES = process.env.CAPTURES;
if (CAPTURES) mkdirSync(CAPTURES, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME });

async function waitReady(page, fw) {
	await expect(page.locator("article header small").nth(0)).toHaveText("React 19.2.7", {
		timeout: 12000,
	});
	const expectedFw = { svelte: "Svelte 5.57.2", react: "React 19.2.3", vue: "Vue 3.5.45" }[fw];
	await expect(page.locator("article header small").nth(1)).toHaveText(expectedFw, {
		timeout: 12000,
	});
	await expect(page.locator("article header small").nth(2)).toHaveText(expectedFw, {
		timeout: 12000,
	});
}

try {
	for (const fw of ["svelte", "react", "vue"]) {
		const page = await browser.newPage({
			viewport: { width: 1280, height: 860 },
			deviceScaleFactor: 2,
		});
		const errors = [];
		page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
		page.on("response", (r) => {
			if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`);
		});
		page.on("console", (m) => {
			if (m.type() === "error") errors.push(`console: ${m.text()}`);
		});

		const [source, target, reference] = [0, 1, 2].map((i) =>
			page.locator("iframe").nth(i).contentFrame(),
		);

		// 1. alert-dialog
		await page.goto(`${BASE_URL}?demo=alert-dialog`);
		await page.selectOption("#framework", fw);
		await waitReady(page, fw);
		await target.getByRole("button", { name: "删除工作区" }).click();
		await expect(target.getByRole("alertdialog")).toBeVisible();
		// Backdrop click must NOT dismiss alert-dialog
		await target.locator("body").click({ position: { x: 8, y: 8 }, force: true });
		await expect(target.getByRole("alertdialog")).toBeVisible();
		if (CAPTURES && fw === "svelte") {
			await source.getByRole("button", { name: "删除工作区" }).click();
			await expect(source.getByRole("alertdialog")).toBeVisible();
			await page.screenshot({ path: `${CAPTURES}/alert-dialog-open.png` });
			await source.getByRole("button", { name: "取消" }).click();
		}
		await target.getByRole("button", { name: "永久删除" }).click();
		await expect(target.getByRole("alertdialog")).toBeHidden();
		await expect(target.locator("body > ol")).toContainText("confirm");
		// confirm case with closeOnClick=false guard
		await page.selectOption("#scenario", "confirm");
		await waitReady(page, fw);
		await target.getByRole("button", { name: "发布版本" }).click();
		await target.getByRole("button", { name: "检查并继续" }).click();
		await expect(target.getByRole("alertdialog")).toBeVisible();
		await expect(target.locator("body > ol")).not.toContainText("confirm");
		await page.keyboard.press("Escape");
		await expect(target.getByRole("button", { name: "发布版本" })).toBeFocused();
		await page.keyboard.press("Enter");
		await target.getByRole("button", { name: "检查并继续" }).click();
		await target.getByRole("button", { name: "确认发布" }).click();
		await expect(target.getByRole("alertdialog")).toBeHidden();
		await expect(target.locator("body > ol li").filter({ hasText: "confirm" })).toHaveCount(1);
		// disabled case
		await page.selectOption("#scenario", "disabled");
		await waitReady(page, fw);
		await expect(target.getByRole("button", { name: "删除工作区" })).toBeDisabled();

		// 2. context-menu
		await page.goto(`${BASE_URL}?demo=context-menu`);
		await page.selectOption("#framework", fw);
		await waitReady(page, fw);
		const zone = target.locator(".iq-ov-zone");
		await zone.click({ button: "right" });
		await expect(target.getByRole("menu")).toBeVisible();
		await expect(target.getByRole("menu")).toBeInViewport({ ratio: 0.99 });
		if (CAPTURES && fw === "react") {
			await source.locator(".iq-ov-zone").click({ button: "right" });
			await expect(source.getByRole("menu")).toBeVisible();
			await zone.click({ button: "right" });
			await expect(target.getByRole("menu")).toBeVisible();
			await page.screenshot({ path: `${CAPTURES}/context-menu-open.png` });
		}
		await target.locator("[role='menu']").press("ArrowDown");
		await target.locator("[role='menu']").press("Enter");
		await expect(target.getByRole("menu")).toBeHidden();
		await expect(target.locator("body > ol")).toContainText("select");
		// Shift+F10 keyboard open, disabled skip (End -> ArrowUp skips disabled '归档'), and Escape focus return
		await zone.focus();
		await zone.press("Shift+F10");
		await expect(target.getByRole("menu")).toBeVisible();
		await page.keyboard.press("End");
		await page.keyboard.press("ArrowUp");
		await expect(target.getByRole("menuitem", { name: /重命名/ })).toBeFocused();
		await page.keyboard.press("Escape");
		await expect(target.getByRole("menu")).toBeHidden();
		await expect(zone).toBeFocused();
		// empty case
		await page.selectOption("#scenario", "empty");
		await waitReady(page, fw);
		await target.locator(".iq-ov-zone").click({ button: "right" });
		await expect(target.getByRole("menu")).toHaveCount(0);
		await target.locator(".iq-ov-zone").focus();
		await target.locator(".iq-ov-zone").press("Shift+F10");
		await expect(target.getByRole("menu")).toHaveCount(0);

		// 3. dialog
		await page.goto(`${BASE_URL}?demo=dialog`);
		await page.selectOption("#framework", fw);
		await waitReady(page, fw);
		await target.getByRole("button", { name: "编辑工作区" }).click();
		await expect(target.getByRole("dialog")).toBeVisible();
		await target.locator(".iq-ov-input").fill("Valar Updated");
		await target.getByRole("button", { name: "保存更改" }).click();
		await expect(target.getByRole("dialog")).toBeHidden();
		await expect(target.locator("main")).toContainText("Valar Updated");
		await expect(target.locator("body > ol")).toContainText("save");
		const edit = target.getByRole("button", { name: "编辑工作区" });
		for (const exit of ["cancel", "escape", "outside"]) {
			await edit.click();
			const field = target.getByRole("textbox", { name: "工作区名称" });
			await expect(field).toHaveValue("Valar Updated");
			await field.fill("未保存");
			if (exit === "cancel") await target.getByRole("button", { name: "取消" }).click();
			if (exit === "escape") await field.press("Escape");
			if (exit === "outside") await target.locator("body").click({ position: { x: 8, y: 8 }, force: true });
			await expect(target.getByRole("dialog")).toBeHidden();
			await expect(target.locator("main")).toContainText("Valar Updated");
			await expect(edit).toBeFocused();
		}
		await expect(target.locator("body > ol li").filter({ hasText: "save" })).toHaveCount(1);

		// 4. drawer
		await page.goto(`${BASE_URL}?demo=drawer`);
		await page.selectOption("#framework", fw);
		await waitReady(page, fw);
		const bottomDrawerBtn = target.getByRole("button", { name: "打开底部抽屉" });
		await bottomDrawerBtn.click();
		await expect(target.getByRole("dialog")).toBeVisible();
		if (CAPTURES && fw === "vue") {
			await source.getByRole("button", { name: "打开底部抽屉" }).click();
			await expect(source.getByRole("dialog")).toBeVisible();
			await page.screenshot({ path: `${CAPTURES}/drawer-open.png` });
			await source.getByRole("button", { name: "取消" }).click();
		}
		await target.getByRole("button", { name: "完成" }).click();
		await expect(target.getByRole("dialog")).toBeHidden();
		await expect(target.locator("body > ol")).toContainText("confirm");
		// Escape dismiss & focus return
		await bottomDrawerBtn.focus();
		await bottomDrawerBtn.press("Enter");
		await expect(target.getByRole("dialog")).toBeVisible();
		await page.keyboard.press("Escape");
		await expect(target.getByRole("dialog")).toBeHidden();
		await expect(bottomDrawerBtn).toBeFocused();
		// right case
		await page.selectOption("#scenario", "right");
		await waitReady(page, fw);
		const rightDrawerBtn = target.getByRole("button", { name: "打开右侧抽屉" });
		await rightDrawerBtn.click();
		await expect(target.getByRole("dialog")).toBeVisible();
		await target.getByRole("button", { name: "关闭" }).click();
		await expect(target.getByRole("dialog")).toBeHidden();
		await expect(rightDrawerBtn).toBeFocused();
		// disabled case
		await page.selectOption("#scenario", "disabled");
		await waitReady(page, fw);
		await expect(target.getByRole("button", { name: "打开底部抽屉" })).toBeDisabled();

		// 5. dropdown
		await page.goto(`${BASE_URL}?demo=dropdown`);
		await page.selectOption("#framework", fw);
		await waitReady(page, fw);
		await target.locator(".iq-ov-dropdown-trigger").click();
		await expect(target.getByRole("listbox")).toBeVisible();
		expect(await target.getByRole("listbox").evaluate((el) => el.getBoundingClientRect().bottom <=
			document.querySelector("body > ol").getBoundingClientRect().top)).toBe(true);
		await target.getByRole("option", { name: "评审中" }).click();
		await expect(target.locator(".iq-ov-dropdown-trigger")).toContainText("评审中");
		await expect(target.locator("body > ol")).toContainText("change");
		const trigger = target.locator(".iq-ov-dropdown-trigger");
		await expect(trigger).toBeFocused();
		await trigger.press("Enter");
		await expect(target.getByRole("listbox")).toBeVisible();
		await page.keyboard.press("ArrowDown");
		await page.keyboard.press("Enter");
		await expect(trigger).toContainText("已完成");
		// action case
		await page.selectOption("#scenario", "action");
		await waitReady(page, fw);
		await target.locator(".iq-ov-dropdown-trigger").click();
		await target.getByRole("menuitem", { name: "导出 JSON" }).click();
		await expect(target.locator("body > ol")).toContainText("action");
		await trigger.press("Enter");
		await expect(target.getByRole("menu")).toBeVisible();
		await page.keyboard.press("End");
		await page.keyboard.press("ArrowUp");
		await page.keyboard.press("Enter");
		await expect(target.locator("body > ol li").filter({ hasText: "export" })).toHaveCount(2);

		// 6. hover-card
		await page.goto(`${BASE_URL}?demo=hover-card`);
		await page.selectOption("#framework", fw);
		await waitReady(page, fw);
		const hoverTrigger = target.getByRole("button", { name: "@valar-design" });
		// Pointer hover open, hover into card stays open, move away closes
		await hoverTrigger.hover();
		await expect(target.getByRole("dialog")).toBeVisible();
		if (CAPTURES && fw === "svelte") {
			await source.getByRole("button", { name: "@valar-design" }).focus();
			await expect(source.getByRole("dialog")).toBeVisible();
			await page.screenshot({ path: `${CAPTURES}/hover-card-open.png` });
		}
		await target.getByRole("button", { name: "关注更新" }).hover();
		await page.waitForTimeout(220);
		await expect(target.getByRole("dialog")).toBeVisible();
		await target.locator("body").hover({ position: { x: 8, y: 8 } });
		await expect(target.getByRole("dialog")).toBeHidden();
		// Keyboard focus open, internal click keeps open, Escape closes and returns focus without reopening
		await hoverTrigger.focus();
		await expect(target.getByRole("dialog")).toBeVisible();
		await target.getByRole("button", { name: "关注更新" }).click();
		await expect(target.locator("body > ol")).toContainText("follow");
		await page.keyboard.press("Escape");
		await expect(target.getByRole("dialog")).toBeHidden();
		await expect(hoverTrigger).toBeFocused();
		await page.waitForTimeout(250);
		await expect(target.getByRole("dialog")).toBeHidden();

		// 7. popover
		await page.goto(`${BASE_URL}?demo=popover`);
		await page.selectOption("#framework", fw);
		await waitReady(page, fw);
		const popoverTrigger = target.getByRole("button", { name: "图层参数" });
		await popoverTrigger.click();
		await expect(target.getByRole("dialog")).toBeVisible();
		await target.getByRole("button", { name: "更多选项" }).click();
		await expect(target.locator(".iq-ov-popover-extra")).toHaveAttribute("data-expanded", "true");
		await expect(target.locator("body > ol")).toContainText("toggle");
		// Scroll positioning: scrolling main container keeps popover anchored to trigger
		const scrollDelta = await target.locator("main").evaluate(async (mainEl) => {
			const spacer = document.createElement("div");
			spacer.style.height = "600px";
			spacer.dataset.testSpacer = "1";
			mainEl.appendChild(spacer);
			const trigger = mainEl.querySelector("button");
			const beforeTrigger = trigger.getBoundingClientRect().top;
			const beforePop = document.querySelector('[role="dialog"]').getBoundingClientRect().top;
			mainEl.scrollTop = 60;
			await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
			const afterTrigger = trigger.getBoundingClientRect().top;
			const afterPop = document.querySelector('[role="dialog"]').getBoundingClientRect().top;
			spacer.remove();
			mainEl.scrollTop = 0;
			return {
				triggerMoved: Math.round(beforeTrigger - afterTrigger),
				popMoved: Math.round(beforePop - afterPop),
			};
		});
		if (scrollDelta.triggerMoved > 0) {
			expect(Math.abs(scrollDelta.popMoved - scrollDelta.triggerMoved)).toBeLessThanOrEqual(4);
		}
		if (CAPTURES && fw === "svelte") {
			await page.click("#theme");
			await source.getByRole("button", { name: "图层参数" }).click();
			await source.getByRole("button", { name: "更多选项" }).click();
			await page.screenshot({ path: `${CAPTURES}/popover-dark-open.png` });
			await page.click("#theme");
		}
		await target.getByRole("button", { name: "收起更多选项" }).press("Escape");
		await expect(target.getByRole("dialog")).toBeHidden();
		await expect(target.getByRole("button", { name: "图层参数" })).toBeFocused();
		// top case: expanding extra content stays above trigger without overlapping it
		await page.selectOption("#scenario", "top");
		await waitReady(page, fw);
		const topPopoverTrigger = target.getByRole("button", { name: "上方气泡" });
		await topPopoverTrigger.click();
		await expect(target.getByRole("dialog")).toBeVisible();
		await target.getByRole("button", { name: "更多选项" }).click();
		await page.waitForTimeout(240);
		const topOverlap = await target.getByRole("dialog").evaluate((pop) => {
			const btn = document.querySelector("main button");
			return pop.getBoundingClientRect().bottom <= btn.getBoundingClientRect().top + 2;
		});
		expect(topOverlap).toBe(true);
		await page.keyboard.press("Escape");
		await expect(target.getByRole("dialog")).toBeHidden();
		await expect(topPopoverTrigger).toBeFocused();

		// 8. tooltip
		await page.goto(`${BASE_URL}?demo=tooltip`);
		await page.selectOption("#framework", fw);
		await waitReady(page, fw);
		const topTipBtn = target.getByRole("button", { name: "上方" });
		// Pointer hover open & leave close
		await topTipBtn.hover();
		await expect(target.getByRole("tooltip")).toBeVisible();
		await target.locator("body").hover({ position: { x: 8, y: 8 } });
		await expect(target.getByRole("tooltip")).toBeHidden();
		// Keyboard focus open, aria-describedby, Escape dismiss
		await topTipBtn.focus();
		await expect(target.getByRole("tooltip")).toBeVisible();
		await expect(topTipBtn).toHaveAttribute("aria-describedby", /.+/);
		if (CAPTURES && fw === "react") {
			await source.getByRole("button", { name: "上方" }).hover();
			await expect(source.getByRole("tooltip")).toBeVisible();
			await topTipBtn.focus();
			await expect(target.getByRole("tooltip")).toBeVisible();
			await page.screenshot({ path: `${CAPTURES}/tooltip-open.png` });
		}
		await target.locator("body").press("Escape");
		await expect(target.getByRole("tooltip")).toBeHidden();
		await expect(topTipBtn).toBeFocused();
		// delay case
		await page.selectOption("#scenario", "delay");
		await waitReady(page, fw);
		await target.getByRole("button", { name: "0 ms 延迟", exact: true }).hover();
		await expect(target.getByRole("tooltip")).toBeVisible();
		await target.locator("body").hover({ position: { x: 8, y: 8 } });
		await expect(target.getByRole("tooltip")).toBeHidden();
		// empty case
		await page.selectOption("#scenario", "empty");
		await waitReady(page, fw);
		await target.getByRole("button", { name: "无提示按钮" }).focus();
		await expect(target.getByRole("tooltip")).toHaveCount(0);

		// Reference pane smoke check (popover open/close)
		await page.goto(`${BASE_URL}?demo=popover`);
		await page.selectOption("#framework", fw);
		await waitReady(page, fw);
		await reference.getByRole("button", { name: "图层参数" }).click();
		await expect(reference.locator("body")).toContainText("尺寸与约束");

		await page.check("#compact");
		await page.click("#theme");
		for (const system of [false, true]) {
			await page.emulateMedia({ reducedMotion: system ? "reduce" : "no-preference" });
			await page.setChecked("#reduce", !system);
			for (const slug of [
				"select",
				"dropdown",
				"dialog",
				"alert-dialog",
				"context-menu",
				"drawer",
				"hover-card",
				"popover",
				"tooltip",
			]) {
				await page.selectOption("#catalog", slug);
				await waitReady(page, fw);
				let triggerEl;
				if (slug === "context-menu") {
					triggerEl = target.locator(".iq-ov-zone");
					await triggerEl.focus();
					await triggerEl.press("Shift+F10");
				} else if (slug === "hover-card" || slug === "tooltip") {
					triggerEl = target.locator("main button").first();
					await triggerEl.focus();
				} else {
					triggerEl = target.locator("main button").first();
					await triggerEl.click();
				}
				const popup =
					slug === "tooltip"
						? target.getByRole("tooltip")
						: target.locator(
								'[role="listbox"], [role="dialog"], [role="alertdialog"], [role="menu"]',
							);
				await expect(popup).toBeVisible();
				expect(await popup.evaluate(() => document.getAnimations().length), slug).toBe(0);
				await expect(popup).toBeInViewport({ ratio: 0.99 });
				if (slug === "select" || slug === "dropdown") {
					const width = await triggerEl.evaluate((el) => el.offsetWidth);
					expect(await popup.evaluate((el) => el.offsetWidth)).toBe(width);
					expect(await popup.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
				}
				await page.keyboard.press("Escape");
				await expect(popup).toBeHidden();
				await expect(triggerEl).toBeFocused();
			}
		}

		expect(errors, `Errors for ${fw}`).toEqual([]);
		console.log(`PASS ${fw}: all ${SLUGS.length} overlays verified`);
		await page.close();
	}
} finally {
	await browser.close();
}
