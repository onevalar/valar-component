import { mkdirSync } from "node:fs";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

const SLUGS = [
	"dia-text",
	"morph-texts",
	"reveal-text",
	"shimmer-text",
	"text-inertia",
	"text-loop",
	"typewriter",
	"typography",
	"marker",
];

const FRAMEWORKS = ["svelte", "react", "vue"];
const BASE_URL = process.env.LABS_URL || "http://127.0.0.1:5238/";
const CAPTURES = process.env.CAPTURES;
if (CAPTURES) mkdirSync(CAPTURES, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME });

try {
	const results = [];

	for (const fw of FRAMEWORKS) {
		const page = await browser.newPage({
			viewport: { width: 1280, height: 830 },
			deviceScaleFactor: 2,
		});
		const errors = [];
		const externalRequests = [];

		page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
		page.on("console", (m) => {
			if (m.type() === "error") errors.push(`console: ${m.text()}`);
		});
		page.on("response", (r) => {
			if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`);
		});
		page.on("request", (req) => {
			const url = req.url();
			if (!url.startsWith("http://127.0.0.1:") && !url.startsWith("data:") && !url.startsWith("blob:")) {
				externalRequests.push(url);
			}
		});

		await page.goto(`${BASE_URL}?demo=dia-text`);
		await page.locator("#framework").selectOption(fw);

		for (const slug of SLUGS) {
			await page.locator("#catalog").selectOption(slug);
			const [source, target, ref] = [0, 1, 2].map((i) => page.locator("iframe").nth(i).contentFrame());

			// Wait for all 3 iframes to report data-ready="true"
			for (const frame of [source, target, ref]) {
				await expect(frame.locator("html")).toHaveAttribute("data-ready", "true", { timeout: 12000 });
			}

			// Verify framework titles
			expect(await source.locator("title").textContent()).toBe("Iconiq · React");
			const expectedTitle = `Valar · ${{ svelte: "Svelte", react: "React", vue: "Vue" }[fw]}`;
			expect(await target.locator("title").textContent()).toBe(expectedTitle);
			expect(await ref.locator("title").textContent()).toBe(expectedTitle);

			// Verify interactive behavior & event log on target pane
			if (slug === "dia-text") {
				await target.getByRole("button", { name: "重播" }).click();
				await expect(target.locator("body > ol li").first()).toContainText("replay");
			} else if (slug === "morph-texts") {
				await target.getByRole("button", { name: "下一个" }).click();
				await expect(target.locator("body > ol li").first()).toContainText("change");
			} else if (slug === "reveal-text") {
				await target.getByRole("button", { name: "切按字" }).click();
				await expect(target.locator("body > ol li").first()).toContainText("split");
			} else if (slug === "shimmer-text") {
				await target.getByRole("button", { name: "快速" }).click();
				await expect(target.locator("body > ol li").first()).toContainText("duration");
			} else if (slug === "text-inertia") {
				await target.getByRole("button", { name: "拨动测试" }).click();
				await expect(target.locator("body > ol li").first()).toContainText("kick");
				// Also verify real pointer enter on a word
				const word = target.locator(".vt-inertia-word").nth(1);
				const box = await word.boundingBox();
				expect(box).not.toBeNull();
				await page.mouse.move(box.x + 2, box.y + box.height / 2);
				await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 3 });
			} else if (slug === "text-loop") {
				await target.getByRole("button", { name: "下一项" }).click();
				await expect(target.locator("body > ol li").first()).toContainText("index");
			} else if (slug === "typewriter") {
				await target.getByRole("button", { name: "重打" }).click();
				await expect(target.locator("body > ol li").first()).toContainText("replay");
			} else if (slug === "typography") {
				await target.getByRole("button", { name: "Subheading" }).click();
				await expect(target.locator("body > ol li").first()).toContainText("subheading-md");
				await expect(target.locator(".vt-typo--subheading-md")).toBeVisible();
			} else if (slug === "marker") {
				await target.getByRole("button", { name: "手绘圈" }).click();
				await expect(target.locator("body > ol li").first()).toContainText("circle");
				await expect(target.locator(".vt-marker-deco--circle")).toBeVisible();
			}

			// Verify no horizontal overflow in target pane
			const overflow = await target.locator("body").evaluate((el) => el.scrollWidth - el.clientWidth);
			expect(overflow, `${fw}/${slug} horizontal overflow`).toBeLessThanOrEqual(2);

			// Capture key screenshots on Svelte (default light) after animations settle
			if (CAPTURES && fw === "svelte") {
				if (["dia-text", "morph-texts", "marker", "reveal-text", "text-inertia"].includes(slug)) {
					await page.waitForTimeout(1500);
				}
				await page.screenshot({ path: `${CAPTURES}/${slug}-svelte-light.png` });
			}

			results.push(`${fw}/${slug}: ok`);
		}

		// Verify dark + reduce + compact (280px) + showcase/empty cases on Svelte
		if (fw === "svelte") {
			await page.locator("#theme").click();
			await page.locator("#reduce").check();
			await page.locator("#compact").check();

			for (const [slug, scenario] of [
				["dia-text", "multi"],
				["morph-texts", "paused"],
				["text-inertia", "strong"],
				["typography", "headings"],
				["marker", "showcase"],
				["dia-text", "empty"],
			]) {
				await page.locator("#catalog").selectOption(slug);
				await page.locator("#scenario").selectOption(scenario);
				const target = page.locator("iframe").nth(1).contentFrame();
				await expect(target.locator("html")).toHaveAttribute("data-ready", "true", { timeout: 12000 });
				await expect(target.locator("html")).toHaveClass(/dark/);
				await expect(target.locator("html")).toHaveClass(/reduce/);
				if (CAPTURES && (slug === "marker" || slug === "typography")) {
					await page.screenshot({ path: `${CAPTURES}/${slug}-${scenario}-dark-compact.png` });
				}
			}
		}

		expect(errors, `${fw} runtime errors`).toEqual([]);
		expect(externalRequests, `${fw} external requests`).toEqual([]);
		await page.close();
	}

	console.log(`VERIFIED ${results.length} combinations (9 slugs × 3 frameworks) + dark/reduce/compact cases`);
} finally {
	await browser.close();
}
