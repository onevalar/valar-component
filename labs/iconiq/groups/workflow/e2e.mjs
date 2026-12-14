import { mkdirSync } from "node:fs";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

const BASE = process.env.LABS_URL || "http://127.0.0.1:5238/";
const captures = process.env.CAPTURES;
if (captures) mkdirSync(captures, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME });

async function waitReady(page) {
	await expect(page.locator("article header small")).toHaveCount(3);
	for (let i = 0; i < 3; i++) {
		await expect(page.locator("article header small").nth(i)).not.toHaveText(/载入中|未能挂载|运行出错/, {
			timeout: 12000,
		});
	}
}

async function checkNoOverflow(page) {
	for (let i = 0; i < 3; i++) {
		const overflow = await page
			.locator("iframe")
			.nth(i)
			.evaluate((el) => {
				const doc = el.contentDocument;
				if (!doc) return 999;
				return doc.documentElement.scrollWidth - doc.documentElement.clientWidth;
			});
		expect(overflow, `iframe[${i}] horizontal overflow`).toBeLessThanOrEqual(2);
	}
}

try {
	for (const fw of ["svelte", "react", "vue"]) {
		const page = await browser.newPage({
			viewport: { width: 1280, height: 830 },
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

		const frame = (i) => page.locator("iframe").nth(i).contentFrame();

		// 1. Feedback
		await page.goto(`${BASE}?demo=feedback`);
		await page.locator("#framework").selectOption(fw);
		await waitReady(page);
		await checkNoOverflow(page);

		// Open & submit on both original and target
		for (const idx of [0, 1]) {
			const f = frame(idx);
			await f.locator('[data-slot="feedback-form-trigger"]').click();
			await expect(f.getByRole("dialog", { name: "Feedback" })).toBeVisible();
			await f.getByLabel("Feedback message").fill(`Hello from ${fw}-${idx}`);
			if (idx === 1) {
				const input = f.getByLabel("Feedback message");
				const trigger = f.locator('[data-slot="feedback-form-trigger"]');
				await input.press("Escape");
				await expect(trigger).toBeFocused();
				await trigger.click();
				await expect(input).toHaveValue(`Hello from ${fw}-${idx}`);
				await input.dispatchEvent("keydown", { key: "Escape", isComposing: true });
				await input.dispatchEvent("keydown", { key: "Enter", ctrlKey: true, keyCode: 229 });
				await input.dispatchEvent("keydown", { key: "Enter", metaKey: true, isComposing: true });
				await expect(input).toBeEnabled();
				await expect(f.locator("body > ol")).toBeEmpty();
			}
			await f.getByRole("button", { name: "Send feedback" }).click();
			await expect(f.locator('[data-slot="feedback-form-trigger"]')).toBeVisible({ timeout: 5000 });
			await expect(f.locator("body > ol")).toContainText(`Hello from ${fw}-${idx}`);
		}
		await frame(1).locator('[data-slot="feedback-form-trigger"]').click();
		await expect(frame(1).getByLabel("Feedback message")).toHaveValue("");
		if (captures && fw === "svelte") {
			await page.screenshot({ path: `${captures}/feedback-light.png` });
		}
		// Error case stays open, restores focus to textarea, and keeps draft/error on outside click
		await page.locator("#scenario").selectOption("error");
		await waitReady(page);
		await page.check("#compact");
		await waitReady(page);
		await frame(1).locator('[data-slot="feedback-form-trigger"]').click();
		await frame(1).getByLabel("Feedback message").fill("Retry me");
		await frame(1).getByRole("button", { name: "Send feedback" }).click();
		await expect(frame(1).getByRole("alert")).toBeVisible({ timeout: 4000 });
		await expect(frame(1).getByRole("dialog", { name: "Feedback" })).toBeVisible();
		await expect(frame(1).getByLabel("Feedback message")).toBeFocused();
		await checkNoOverflow(page);
		await frame(1).locator("body").click({ position: { x: 3, y: 3 } });
		await frame(1).locator('[data-slot="feedback-form-trigger"]').click();
		await expect(frame(1).getByLabel("Feedback message")).toHaveValue("Retry me");
		await expect(frame(1).getByRole("alert")).toBeVisible();
		await page.uncheck("#compact");
		await waitReady(page);

		// 2. Team Invitation
		await page.goto(`${BASE}?demo=team-invitation`);
		await page.locator("#framework").selectOption(fw);
		await waitReady(page);
		await checkNoOverflow(page);
		await page.check("#compact");
		await waitReady(page);
		await checkNoOverflow(page);
		expect(await frame(1).locator("html").evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0);
		await page.uncheck("#compact");
		await waitReady(page);
		if (captures && fw === "svelte") {
			await page.screenshot({ path: `${captures}/team-invitation-light.png` });
		}
		// IME composing Enter does not invite; real invite lands in pending tab
		const emailInput = frame(1).getByLabel("邀请邮箱");
		await emailInput.fill("new@valar.dev");
		await emailInput.dispatchEvent("keydown", { key: "Enter", isComposing: true });
		await expect(frame(1).locator("body > ol")).toBeEmpty();
		await frame(1).locator(".wf-invite-row button").click();
		await expect(frame(1).locator("body > ol")).toContainText("new@valar.dev");
		// Role Select dropdown works with formal Valar Select
		await frame(1).getByRole("combobox", { name: "Alice Chen 角色" }).click();
		await frame(1).getByRole("option", { name: "Editor" }).click();
		await expect(frame(1).locator("body > ol")).toContainText("m-1:Editor");
		// Keyboard tab navigation (Tabs)
		const inviteTab = frame(1).getByRole("tab", { name: "邀请" });
		await inviteTab.focus();
		await inviteTab.press("ArrowRight");
		await expect(frame(1).getByRole("heading", { name: "Owner" })).toBeVisible();
		await frame(1).getByRole("tab", { name: "待处理" }).click();
		await expect(frame(1).getByRole("tabpanel", { name: "待处理" }).locator("ul.wf-list")).toContainText("new@valar.dev");
		// Empty scenario
		await page.locator("#scenario").selectOption("empty");
		await waitReady(page);
		await expect(frame(1).getByText("暂无团队成员")).toBeVisible();

		// 3. Setup Checklist
		await page.goto(`${BASE}?demo=setup-checklist`);
		await page.locator("#framework").selectOption(fw);
		await waitReady(page);
		await checkNoOverflow(page);
		await page.check("#compact");
		await waitReady(page);
		await checkNoOverflow(page);
		expect(await frame(1).locator("html").evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0);
		await expect(frame(1).getByRole("status")).toContainText("33%");
		await frame(1).getByRole("button", { name: /邀请协作成员/ }).click();
		await expect(frame(1).getByRole("status")).toContainText("67%");
		const deployStep = frame(1).getByRole("button", { name: /连接构建流水线/ });
		await deployStep.focus();
		await deployStep.press("Enter");
		await expect(frame(1).getByRole("status")).toContainText("100%");
		if (captures && fw === "svelte") {
			await page.screenshot({ path: `${captures}/setup-checklist-light.png` });
		}

		// 4. File Upload
		await page.goto(`${BASE}?demo=file-upload`);
		await page.locator("#framework").selectOption(fw);
		await waitReady(page);
		await checkNoOverflow(page);
		await expect(frame(1).getByText("2 of 2 ready")).toBeVisible({ timeout: 5000 });
		await expect(frame(1).locator('[data-slot="attachment"]')).toHaveCount(2);
		if (captures && fw === "svelte") {
			await page.screenshot({ path: `${captures}/file-upload-light.png` });
		}
		// Remove one file, then Clear all
		await frame(1).getByRole("button", { name: "Remove design-spec.pdf" }).click();
		await expect(frame(1).getByText("1 of 1 ready")).toBeVisible();
		await frame(1).getByRole("button", { name: "Clear all" }).click();
		await expect(frame(1).locator('[data-slot="attachment"]')).toHaveCount(0);
		// Disabled scenario
		await page.locator("#scenario").selectOption("disabled");
		await waitReady(page);
		await expect(frame(1).getByRole("button", { name: "Upload files" })).toHaveAttribute("aria-disabled", "true");
		// Error case in compact 280px -> retry succeeds, no overflow
		await page.locator("#scenario").selectOption("error");
		await page.check("#compact");
		await waitReady(page);
		await expect(frame(1).getByRole("button", { name: /Retry upload/ })).toBeVisible({ timeout: 4000 });
		await checkNoOverflow(page);
		if (captures && fw === "svelte") {
			await page.screenshot({ path: `${captures}/file-upload-error-compact.png` });
		}
		await frame(1).getByRole("button", { name: /Retry upload/ }).click();
		await expect(frame(1).getByText("1 of 1 ready")).toBeVisible({ timeout: 4000 });
		await page.uncheck("#compact");

		// 5. Bento Builder
		await page.goto(`${BASE}?demo=bento-builder`);
		await page.locator("#framework").selectOption(fw);
		await waitReady(page);
		await checkNoOverflow(page);
		await expect(frame(1).getByText("6 卡片 · 4 列")).toBeVisible();
		await frame(1).getByRole("button", { name: "Add tile" }).click();
		await expect(frame(1).getByText("7 卡片 · 4 列")).toBeVisible();
		// Inline rename on newly selected tile
		const renameInput = frame(1).getByLabel("Tile name");
		await expect(renameInput).toBeVisible();
		await renameInput.fill("Metrics");
		await expect(renameInput).toHaveValue("Metrics");
		if (captures && fw === "svelte") {
			await page.screenshot({ path: `${captures}/bento-builder-light.png` });
		}
		// Compact 280px + dark + reduce check on bento-builder
		await page.locator("#compact").check();
		await page.locator("#reduce").check();
		await page.locator("#theme").click();
		await waitReady(page);
		await checkNoOverflow(page);
		if (captures && fw === "svelte") {
			await page.screenshot({ path: `${captures}/bento-builder-dark-compact.png` });
		}

		expect(errors, `${fw} errors`).toEqual([]);
		await page.close();
		console.log(`PASS: ${fw} (all 5 workflow demos)`);
	}
} finally {
	await browser.close();
}
