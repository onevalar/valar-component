import { mkdirSync } from "node:fs";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

// Pure helper checks (without DOM)
const QUERY_SPLIT_RE = /\s+/;
function getInitials(name) {
	const parts = name.trim().split(QUERY_SPLIT_RE);
	const first = parts[0]?.[0] ?? "";
	const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
	return `${first}${last}`.toUpperCase();
}
expect(getInitials("Lin Chen")).toBe("LC");
expect(getInitials("Ada")).toBe("A");

const SLUGS = [
	"accordion",
	"collapsible",
	"faq-pro",
	"card",
	"carousel",
	"infiniteribbon",
	"logo-carousal",
	"testimonials",
];

const BASE = process.env.LABS_URL || "http://127.0.0.1:5238/";
const CAPTURES = process.env.CAPTURES;
if (CAPTURES) mkdirSync(CAPTURES, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME });

async function waitReady(page, fw, dark) {
	await expect(page.locator("form button")).toBeEnabled({ timeout: 12000 });
	const [source, target] = [0, 1].map((i) => page.locator("iframe").nth(i).contentFrame());
	const expectedTargetTitle = `Valar · ${{ svelte: "Svelte", react: "React", vue: "Vue" }[fw]}`;
	expect(await source.locator("title").textContent()).toBe("Iconiq · React");
	expect(await target.locator("title").textContent()).toBe(expectedTargetTitle);

	const sizes = await page.evaluate(() =>
		Array.from(frames, (f) => ({
			w: f.innerWidth,
			sw: f.document.documentElement.scrollWidth,
			dark: f.document.documentElement.classList.contains("dark"),
		})),
	);
	for (const s of sizes) {
		expect(s.w).toBe(sizes[0].w);
		expect(s.sw).toBeLessThanOrEqual(s.w + 1);
		expect(s.dark).toBe(dark);
	}
	return {
		source,
		target,
		reference: page.locator("iframe").nth(2).contentFrame(),
	};
}

try {
	for (const fw of ["svelte", "react", "vue"]) {
		for (const dark of [false, true]) {
			const page = await browser.newPage({
				viewport: { width: 1280, height: 860 },
				deviceScaleFactor: 2,
				reducedMotion: dark ? "reduce" : "no-preference",
			});
			const errors = [];
			const externalRequests = [];
			page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
			page.on("console", (m) => {
				if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
			});
			page.on("request", (req) => {
				const url = req.url();
				if (!url.startsWith(BASE) && !url.startsWith("data:") && !url.startsWith("about:")) {
					externalRequests.push(url);
				}
			});
			page.on("response", (res) => {
				if (res.status() >= 400) errors.push(`HTTP ${res.status()}: ${res.url()}`);
			});

			await page.goto(`${BASE}?demo=accordion`);
			await page.selectOption("#framework", fw);
			if (dark) {
				await page.click("#theme");
				await page.check("#compact");
				await page.check("#reduce");
			}

			for (const slug of SLUGS) {
				await page.selectOption("#catalog", slug);
				const { source, target } = await waitReady(page, fw, dark);

				if (slug === "accordion") {
					await expect(target.locator('[data-slot="accordion"]')).toBeVisible();
					const firstTrigger = target.locator(".vc-acc-trigger").first();
					await firstTrigger.click();
					await expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
					await firstTrigger.press("ArrowDown");
					const secondTrigger = target.locator(".vc-acc-trigger").nth(1);
					await expect(secondTrigger).toBeFocused();
					await expect(target.locator("body > ol li").first()).toContainText("change");

					// Original click works too
					await source.locator("button").first().click();

					if (!dark) {
						await page.selectOption("#scenario", "quiet");
						const { target: tQuiet } = await waitReady(page, fw, dark);
						await expect(tQuiet.locator('[data-slot="accordion"]')).toHaveAttribute("data-variant", "quiet");
						await tQuiet.locator(".vc-acc-trigger").first().click();
						await expect(tQuiet.locator(".vc-acc-trigger").first()).toHaveAttribute("aria-expanded", "true");

						await page.selectOption("#scenario", "multiple");
						const { target: t2 } = await waitReady(page, fw, dark);
						await t2.locator(".vc-acc-trigger").nth(0).click();
						await t2.locator(".vc-acc-trigger").nth(1).click();
						await expect(t2.locator(".vc-acc-trigger").nth(0)).toHaveAttribute("aria-expanded", "true");
						await expect(t2.locator(".vc-acc-trigger").nth(1)).toHaveAttribute("aria-expanded", "true");
						await page.waitForTimeout(260);
					}
				} else if (slug === "collapsible") {
					await expect(target.locator('[data-slot="collapsible"]')).toBeVisible();
					const trigger = target.locator(".vc-col-trigger");
					await trigger.click();
					await expect(trigger).toHaveAttribute("aria-expanded", "true");
					await expect(target.locator("body > ol li").first()).toContainText("开启");

					await source.locator("button").first().click();
					await expect(source.locator("body > ol li").first()).toContainText("开启");

					if (!dark) {
						await page.selectOption("#scenario", "disabled");
						const { target: t2 } = await waitReady(page, fw, dark);
						await expect(t2.locator(".vc-col-trigger")).toBeDisabled();
					}
				} else if (slug === "faq-pro") {
					await expect(target.locator('[data-slot="input"]')).toBeVisible();
					await expect(target.locator('[data-slot="accordion"]')).toBeVisible();
					const firstFaq = target.locator(".vc-faq-trigger").first();
					await expect(firstFaq).toHaveAttribute("aria-expanded", "true");
					// Keyboard navigation skips disabled 4th item and wraps
					await firstFaq.focus();
					await firstFaq.press("End");
					await expect(target.locator(".vc-faq-trigger").nth(2)).toBeFocused();

					const input = target.locator(".vc-faq-input");
					await input.fill("快捷键");
					await expect(target.locator(".vc-faq-item")).toHaveCount(1);
					await expect(target.locator(".vc-faq-mark").first()).toContainText("快捷键");
					await target.locator(".vc-faq-clear").click();
					await expect(target.locator(".vc-faq-item")).toHaveCount(4);
					await expect(input).toBeFocused();

					// No-results state & Escape clear
					await input.fill("不存在的关键词xyz");
					await expect(target.locator(".vc-faq-empty")).toContainText("没有匹配的问答");
					await input.press("Escape");
					await expect(target.locator(".vc-faq-item")).toHaveCount(4);

					if (!dark) {
						await page.selectOption("#scenario", "no-search");
						const { target: tNoSearch } = await waitReady(page, fw, dark);
						await expect(tNoSearch.locator(".vc-faq-input")).toHaveCount(0);
						await expect(tNoSearch.locator(".vc-faq-item")).toHaveCount(4);

						await page.selectOption("#scenario", "empty");
						const { target: t2 } = await waitReady(page, fw, dark);
						await expect(t2.locator(".vc-faq-empty")).toBeVisible();
					}
				} else if (slug === "card") {
					await expect(target.locator('[data-slot="card"]')).toBeVisible();
					await expect(target.locator('[data-slot="card-action"]')).toBeVisible();
					await target.locator(".vc-card-action button").click();
					await expect(target.locator("body > ol")).toContainText("查看");
					await source.locator("button").first().click();
					await expect(source.locator("body > ol")).toContainText("查看");
				} else if (slug === "carousel") {
					await expect(target.locator('[data-slot="carousel"]')).toBeVisible();
					const nextBtn = target.locator('button[aria-label="下一张"]');
					const prevBtn = target.locator('button[aria-label="上一张"]');
					await expect(prevBtn).toBeDisabled();
					await nextBtn.click();
					await expect(target.locator("body > ol li").first()).toContainText("2");
					await target.locator(".vc-car").focus();
					await target.locator(".vc-car").press("ArrowRight");
					await expect(target.locator("body > ol li").first()).toContainText("3");

					if (!dark) {
						await page.selectOption("#scenario", "loop");
						const { target: t2 } = await waitReady(page, fw, dark);
						await t2.locator('button[aria-label="上一张"]').click();
						await expect(t2.locator("body > ol li").first()).toContainText("4");
						await page.waitForTimeout(700);
					}
				} else if (slug === "infiniteribbon") {
					if (dark) {
						await expect(target.locator(".vc-ribbon-static")).toBeVisible();
					} else {
						await target.locator(".vc-ribbon-bar button").click();
						await expect(target.locator(".vc-ribbon-track")).toHaveAttribute("data-paused", "true");
						await expect(target.locator("body > ol li").first()).toContainText("开启");
					}
				} else if (slug === "logo-carousal") {
					await target.locator(".vc-ribbon-bar button").click();
					await expect(target.locator("body > ol li").first()).toContainText("cycle");
				} else if (slug === "testimonials") {
					const quote = target.locator(".vc-quote").first();
					await quote.focus();
					await expect(target.locator("body > ol li").first()).toContainText("1");
				}

				if (CAPTURES && fw === "svelte") {
					await page.screenshot({
						path: `${CAPTURES}/${slug}-${dark ? "dark-compact" : "light"}.png`,
					});
				}
			}

			expect(errors, `Errors in ${fw} dark=${dark}`).toEqual([]);
			expect(externalRequests, `External requests in ${fw} dark=${dark}`).toEqual([]);
			console.log(`PASS ${fw} ${dark ? "dark/280/reduce" : "light/wide"} (${SLUGS.length} components)`);
			await page.close();
		}
	}
} finally {
	await browser.close();
}
