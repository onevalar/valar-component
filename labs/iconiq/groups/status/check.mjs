import { mkdirSync } from "node:fs";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

const BASE = process.env.LABS_URL || "http://127.0.0.1:5238/";
const captures = process.env.CAPTURES;
if (captures) mkdirSync(captures, { recursive: true });

const SLUGS = [
	"alert",
	"avatar",
	"badge",
	"banner",
	"verified-badge",
	"status-dot",
	"skeleton",
	"spinner",
	"progress",
	"separator",
	"favicon-badge",
];

const browser = await chromium.launch({ executablePath: process.env.CHROME });
const externalRequests = [];

try {
	for (const fw of ["svelte", "react", "vue"]) {
		const page = await browser.newPage({
			viewport: { width: 1280, height: 860 },
			deviceScaleFactor: 2,
		});
		const errors = [];
		page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
		page.on("console", (m) => {
			if (m.type() === "error") errors.push(`console: ${m.text()}`);
		});
		page.on("request", (req) => {
			const url = req.url();
			if (url.startsWith("http") && !url.startsWith("http://127.0.0.1:5238")) {
				externalRequests.push(`${fw}: ${url}`);
			}
		});
		page.on("response", (r) => {
			if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`);
		});

		await page.goto(`${BASE}?demo=alert`);
		await page.selectOption("#framework", fw);

		const waitReady = async () => {
			await expect(page.locator("article header small").nth(0)).toHaveText("React 19.2.7", { timeout: 12000 });
			await expect(page.locator("article header small").nth(1)).not.toHaveText(/载入中|出错|未能/, { timeout: 12000 });
			await expect(page.locator("article header small").nth(2)).not.toHaveText(/载入中|出错|未能/, { timeout: 12000 });
			const overflow = await page.evaluate(() =>
				Array.from(frames, (f) => ({
					w: f.innerWidth,
					sw: f.document.documentElement.scrollWidth,
				})),
			);
			for (const o of overflow) {
				expect(o.sw).toBeLessThanOrEqual(o.w + 1);
			}
		};

		const selectDemo = async (slug, scenario = "default") => {
			await page.selectOption("#catalog", slug);
			await waitReady();
			if (scenario !== "default") {
				await page.selectOption("#scenario", scenario);
				await waitReady();
			}
		};

		const pane = (i) => page.locator("iframe").nth(i).contentFrame();

		// 1. alert: switch appearance, dismiss, reopen, Escape + formal Alert data-slot
		await selectDemo("alert");
		await expect(pane(1).locator("[data-slot='alert']")).toHaveCount(1);
		await expect(pane(1).locator("[data-slot='alert-title']")).toHaveCount(1);
		await expect(pane(1).locator("[data-slot='alert-description']")).toHaveCount(1);
		await expect(pane(1).locator("[data-slot='alert-action']")).toHaveCount(1);
		for (const i of [0, 1]) {
			const f = pane(i);
			await f.getByRole("button", { name: "warning" }).click();
			await expect(f.getByRole("alert")).toContainText("warning");
			await f.locator("button[aria-label]").click();
			await expect(f.getByRole("alert")).toHaveCount(0);
			await f.getByRole("button", { name: "重新显示提示" }).click();
			await expect(f.getByRole("alert")).toHaveCount(1);
			await f.locator("body").press("Escape");
			await expect(f.getByRole("alert")).toHaveCount(0);
		}
		if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/alert-light.png` });
		await selectDemo("alert", "static");
		await expect(pane(1).getByRole("button", { name: "升级套餐" })).toBeVisible();

		// 2. avatar: group + formal Avatar data-slot + tooltip on focus + fallback initials
		await selectDemo("avatar");
		await expect(pane(1).locator("[data-slot='avatar-group']")).toHaveCount(1);
		await expect(pane(1).locator("[data-slot='avatar']")).toHaveCount(3);
		await expect(pane(1).locator("[data-slot='avatar-badge']")).toHaveCount(3);
		await expect(pane(1).locator("[data-slot='avatar-group-count']")).toHaveCount(1);
		const av1 = pane(1).locator(".vs-avatar").first();
		await av1.focus();
		await expect(pane(1).getByRole("tooltip")).toContainText("Lin Chen");
		await selectDemo("avatar", "fallback");
		await expect(pane(1).locator("main")).toContainText("LC");
		await expect(pane(1).locator("main")).toContainText("ML");
		await expect(pane(1).locator("main")).toContainText("VA");
		await expect(pane(1).locator("main")).toContainText("?");
		if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/avatar-fallback.png` });

		// 3. badge: formal Badge data-slot + click + keyboard Enter + dismissible
		await selectDemo("badge");
		await expect(pane(1).locator("[data-slot='badge']")).toHaveCount(4);
		await pane(1).getByRole("button", { name: "New Release" }).click();
		await expect(pane(1).locator("body > ol")).toContainText("new-release");
		const stableBadge = pane(1).getByRole("button", { name: "Stable" });
		await stableBadge.focus();
		await stableBadge.press("Enter");
		await expect(pane(1).locator("body > ol")).toContainText("stable");
		await selectDemo("badge", "dismissible");
		await pane(1).getByRole("button", { name: "移除 Design" }).click();
		await expect(pane(1).locator("body > ol")).toContainText("design");

		// 4. banner: morph bar -> pill -> auto-dismiss + variants with actionHref link
		await selectDemo("banner");
		if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/banner-bar.png` });
		for (const i of [0, 1]) {
			const f = pane(i);
			await f.getByRole("button", { name: "应用更新" }).click();
			await expect(f.locator("[data-phase='pill']")).toBeVisible();
			await expect(f.locator("[data-phase='pill']")).toContainText("更新已就绪");
		}
		if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/banner-pill.png` });
		await expect(pane(1).getByRole("button", { name: "重新显示横幅" })).toBeVisible({ timeout: 4000 });
		await selectDemo("banner", "variants");
		const releaseLink = pane(1).locator("a.vs-banner-act[href='#release-notes']");
		await expect(releaseLink).toBeVisible();
		await releaseLink.click();
		await expect(pane(1).locator("body > ol")).toContainText("release-notes");

		// 5. verified-badge: 3 tones + static sizes
		await selectDemo("verified-badge");
		await expect(pane(1).getByRole("img", { name: "官方认证" })).toBeVisible();
		await selectDemo("verified-badge", "static");
		await expect(pane(1).getByRole("img", { name: "34px 认证" })).toBeVisible();

		// 6. status-dot: switch state BUILDING -> READY + tones
		await selectDemo("status-dot");
		await expect(pane(1).locator(".vs-status-dot-ripple")).toHaveCount(2);
		await pane(1).getByRole("button", { name: "READY" }).click();
		await expect(pane(1).locator(".vs-status-dot-label")).toHaveText("Ready");
		await expect(pane(1).locator(".vs-status-dot-ripple")).toHaveCount(0);
		if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/status-dot.png` });

		// 7. skeleton: formal Skeleton data-slot + default shimmer + fade status
		await selectDemo("skeleton");
		await expect(pane(1).locator("[data-slot='skeleton']")).toHaveCount(4);
		await expect(pane(1).locator(".vs-skeleton-shimmer")).toHaveCount(4);
		await selectDemo("skeleton", "fade");
		await expect(pane(1).getByRole("status", { name: "正在加载列表" })).toBeVisible();

		// 8. spinner: switch matrix -> dots -> ring (formal Spinner data-slot) + sizes
		await selectDemo("spinner");
		await expect(pane(1).locator(".vs-spinner-cell")).toHaveCount(25);
		await pane(1).getByRole("button", { name: "dots" }).click();
		await expect(pane(1).locator(".vs-spinner-dot")).toHaveCount(3);
		await pane(1).getByRole("button", { name: "ring" }).click();
		await expect(pane(1).locator(".vs-spinner-ring[data-slot='spinner']")).toHaveCount(1);
		if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/spinner.png` });

		// 9. progress: formal Progress data-slot + linear value update + circular + indeterminate
		await selectDemo("progress");
		await expect(pane(1).locator("[data-slot='progress']")).toHaveCount(1);
		await expect(pane(1).locator("[data-slot='progress-indicator']")).toHaveCount(1);
		await pane(1).getByRole("button", { name: "100%" }).click();
		await expect(pane(1).getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
		await selectDemo("progress", "circular");
		await pane(1).getByRole("button", { name: "+20%" }).click();
		await expect(pane(1).getByRole("progressbar")).toHaveAttribute("aria-valuenow", "84");
		if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/progress-circular.png` });
		await selectDemo("progress", "indeterminate");
		const indetBar = pane(1).getByRole("progressbar").first();
		expect(await indetBar.getAttribute("aria-valuenow")).toBeNull();

		// 10. separator: formal Separator data-slot + default + vertical semantic
		await selectDemo("separator");
		await expect(pane(1).locator("[data-slot='separator']")).toHaveCount(5);
		await expect(pane(1).locator(".vs-sep-label-text")).toHaveText("或继续浏览");
		await selectDemo("separator", "vertical");
		await expect(pane(1).locator("[data-slot='separator'][role='separator'][aria-orientation='vertical']")).toHaveCount(3);

		// 11. favicon-badge: switch site + fallback error, idle & multi-candidate recovery
		await selectDemo("favicon-badge");
		await expect(pane(1).locator("[data-favicon-status='success']")).toBeVisible();
		await pane(1).getByRole("button", { name: "Vercel" }).click();
		await expect(pane(1).locator(".vs-favicon-label")).toHaveText("Vercel");
		await selectDemo("favicon-badge", "fallback");
		await expect(pane(1).locator("[data-favicon-status='error']")).toHaveCount(1);
		await expect(pane(1).locator("[data-favicon-status='idle']")).toHaveCount(1);
		await expect(pane(1).locator("[data-favicon-status='success']")).toHaveCount(2);
		await expect(pane(1).locator("body > ol")).toContainText("fallback-load");
		if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/favicon-fallback.png` });

		// Dark + Compact (280px) + Reduced Motion + RTL spot check on banner & status-dot & progress
		await page.click("#theme");
		await page.check("#compact");
		await page.check("#reduce");
		await page.check("#rtl");
		await selectDemo("status-dot");
		const rippleDisplay = await pane(1).locator(".vs-status-dot-ripple").first().evaluate((el) => getComputedStyle(el).display);
		expect(rippleDisplay).toBe("none");
		if (captures && fw === "svelte") await page.screenshot({ path: `${captures}/status-dot-dark-compact-reduce-rtl.png` });
		await selectDemo("progress", "circular");
		if (captures && fw === "vue") await page.screenshot({ path: `${captures}/progress-vue-dark-compact.png` });

		expect(errors, `Errors in ${fw}: ${errors.join("; ")}`).toEqual([]);
		await page.close();
		console.log(`PASS ${fw}: all ${SLUGS.length} components verified`);
	}

	expect(externalRequests, `External requests: ${externalRequests.join(", ")}`).toEqual([]);
	console.log("ALL 3 FRAMEWORKS x 11 COMPONENTS PASSED (0 errors, 0 external requests)");
} finally {
	await browser.close();
}
