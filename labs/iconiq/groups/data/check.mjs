import { mkdirSync } from "node:fs";
import {
	CHART_DATA,
	CONTRIBUTION_DATA,
	FILE_TREE_DATA,
	SAMPLE_CODE,
	TABLE_ROWS,
	buildContributionGrid,
	computeChartNiceMax,
	flattenVisibleTree,
	sortTableRows,
	tokenizeCode,
	updateTreeSelection,
} from "./data.ts";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

// --- 1. Pure helper unit checks ---
expect(computeChartNiceMax(CHART_DATA, ["desktop", "mobile"])).toBe(350);
expect(computeChartNiceMax([], ["desktop"])).toBe(100);

const cgGrid = buildContributionGrid(CONTRIBUTION_DATA, 0);
expect(cgGrid.weeks.length).toBe(26);
expect(cgGrid.totalCount).toBeGreaterThan(0);
expect(cgGrid.monthLabels.length).toBeGreaterThanOrEqual(4);

const sortedAmt = sortTableRows(TABLE_ROWS, "amount", "desc");
expect(sortedAmt[0].id).toBe("INV-107");
expect(sortedAmt.at(-1)?.id).toBe("INV-108");

const filteredTree = flattenVisibleTree(FILE_TREE_DATA, new Set(["src", "src/styles"]), "theme");
expect(filteredTree.map((n) => n.id)).toEqual(["src", "src/styles", "src/styles/theme.css"]);

const multiSel = updateTreeSelection(
	new Set(["package.json"]),
	"README.md",
	["src", "package.json", "README.md"],
	"package.json",
	"multiple",
	{ additive: true },
);
expect([...multiSel].sort()).toEqual(["README.md", "package.json"]);

const codeLines = tokenizeCode(SAMPLE_CODE);
expect(codeLines.length).toBe(7);
expect(codeLines[0][0].kind).toBe("comment");
expect(codeLines[1][0].kind).toBe("keyword");

// --- 2. Live 3-pane browser checks across Svelte, React, Vue ---
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const captures = process.env.CAPTURES;
if (captures) mkdirSync(captures, { recursive: true });
const baseUrl = process.env.LABS_URL || "http://127.0.0.1:5238/";

const fwTitle = { svelte: "Svelte", react: "React", vue: "Vue" };

try {
	for (const fw of ["svelte", "react", "vue"]) {
		for (const dark of [false, true]) {
			const page = await browser.newPage({
				viewport: { width: 1280, height: 900 },
				deviceScaleFactor: 2,
				reducedMotion: dark ? "reduce" : "no-preference",
			});

			const errors = [];
			page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
			page.on("console", (m) => {
				if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
			});
			page.on("request", (req) => {
				const url = req.url();
				if (url.startsWith("http") && !url.startsWith("http://127.0.0.1") && !url.startsWith("http://localhost")) {
					errors.push(`external request blocked: ${url}`);
				}
			});
			page.on("response", (res) => {
				if (res.status() >= 400) errors.push(`http ${res.status()}: ${res.url()}`);
			});

			const source = page.locator("iframe").nth(0).contentFrame();
			const target = page.locator("iframe").nth(1).contentFrame();
			const refPane = page.locator("iframe").nth(2).contentFrame();

			const waitReady = async () => {
				await expect(page.locator("article header small").nth(0)).toHaveText("React 19.2.7", { timeout: 12000 });
				await expect(page.locator("article header small").nth(1)).toContainText(fwTitle[fw], { timeout: 12000 });
				await expect(page.locator("article header small").nth(2)).toContainText(fwTitle[fw], { timeout: 12000 });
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
			};

			const openDemo = async (slug) => {
				await page.goto(`${baseUrl}?demo=${slug}`);
				await page.selectOption("#framework", fw);
				if (dark) {
					const pressed = await page.locator("#theme").getAttribute("aria-pressed");
					if (pressed !== "true") await page.click("#theme");
					await page.check("#compact");
					await page.check("#reduce");
				}
				await waitReady();
			};

			const snap = async (slug, settleMs = 0) => {
				if (captures && (fw === "svelte" || !dark)) {
					if (settleMs > 0) await page.waitForTimeout(settleMs);
					await page.screenshot({ path: `${captures}/${fw}-${dark ? "dark" : "light"}-${slug}.png` });
				}
			};

			// 1. Charts
			await openDemo("charts");
			await expect(target.locator("[data-slot='chart']")).toBeVisible();
			await snap("charts", 650);
			await target.getByRole("button", { name: "Line" }).click();
			await expect(target.locator("body > ol")).toContainText("mode");
			await target.locator(".dg-chart-col").first().click();
			await expect(target.locator("body > ol")).toContainText("Jan");
			await expect(target.getByRole("tooltip")).toBeVisible();
			await target.locator(".dg-chart-col").first().press("ArrowRight");
			await expect(target.getByRole("tooltip")).toContainText("Feb");
			await target.getByRole("button", { name: "Mobile", exact: true }).click();
			await expect(target.locator("body > ol")).toContainText("series");
			await page.selectOption("#scenario", "empty");
			await waitReady();
			await expect(target.locator("[data-slot='empty']")).toBeVisible();
			await expect(target.getByText("No data available")).toBeVisible();
			await expect(source.getByText("No data available")).toBeVisible();
			expect(await refPane.locator("main").textContent()).toContain("无趋势数据");

			// 2. Contribution Graph
			await openDemo("contribution-graph");
			await snap("contribution-graph", 1200);
			const cgCell = target.locator(".dg-cg-cell[data-date]").last();
			await cgCell.hover();
			await expect(target.getByRole("tooltip")).toBeVisible();
			await cgCell.click();
			await expect(target.locator("body > ol")).toContainText("select");
			await source.locator("rect[data-date]").last().click();
			await expect(source.locator("body > ol")).toContainText("select");
			await page.selectOption("#scenario", "minimal");
			await waitReady();
			await expect(target.locator(".dg-cg-month")).toHaveCount(0);
			await page.selectOption("#scenario", "empty");
			await waitReady();
			await expect(target.locator("[data-slot='empty']")).toBeVisible();
			await expect(target.getByText("No contributions")).toBeVisible();

			// 3. Table
			await openDemo("table");
			await expect(target.locator("[data-slot='table']")).toBeVisible();
			await expect(target.locator("[data-slot='badge']").first()).toBeVisible();
			await snap("table");
			const sortBtn = target.getByRole("button", { name: /Amount/ });
			await sortBtn.click();
			await expect(target.locator("th[aria-sort='ascending']")).toHaveCount(1);
			await sortBtn.click();
			await expect(target.locator("th[aria-sort='descending']")).toHaveCount(1);
			await target.getByRole("button", { name: "Next page" }).click();
			await expect(target.getByText("5–8 of 8")).toBeVisible();
			await target.getByLabel("Select all rows").click();
			await expect(target.locator("body > ol")).toContainText("select");
			await source.getByRole("button", { name: "Next page" }).click();
			await expect(source.locator("body > ol")).toContainText("page");
			await page.selectOption("#scenario", "loading");
			await waitReady();
			await expect(target.locator("[data-slot='skeleton'].dg-skel").first()).toBeVisible();
			await page.selectOption("#scenario", "empty");
			await waitReady();
			await expect(target.getByText("No invoices found.")).toBeVisible();

			// 4. File Tree
			await openDemo("file-tree");
			await expect(target.locator("[data-slot='input']")).toBeVisible();
			await snap("file-tree");
			const compNode = target.getByRole("treeitem", { name: "components" });
			await expect(compNode).toHaveAttribute("aria-expanded", "true");
			await compNode.click();
			await expect(compNode).toHaveAttribute("aria-expanded", "false");
			await compNode.press("ArrowRight");
			await expect(compNode).toHaveAttribute("aria-expanded", "true");
			await target.getByLabel("Filter files").fill("theme");
			await expect(target.getByRole("treeitem", { name: "theme.css" })).toBeVisible();
			await source.getByRole("treeitem", { name: "package.json" }).click();
			await expect(source.locator("body > ol")).toContainText("select");
			await page.selectOption("#scenario", "empty");
			await waitReady();
			await expect(target.locator("[data-slot='empty']")).toBeVisible();
			await expect(target.getByText("No matching files")).toBeVisible();

			// 5. Code Block
			await openDemo("code-block");
			await expect(target.locator("[data-slot='code-block']")).toBeVisible();
			await expect(target.locator("[data-slot='code-block-content'][data-numbered]")).toHaveCount(1);
			await snap("code-block");
			await expect(target.locator("[data-highlighted='true']")).toHaveCount(2);
			await target.getByRole("button", { name: "Copy code" }).click();
			await expect(target.getByRole("button", { name: "Copied" })).toBeVisible();
			await expect(target.locator("body > ol")).toContainText("copy");
			await source.getByRole("button", { name: "Copy code" }).click();
			await expect(source.locator("body > ol")).toContainText("copy");
			await page.selectOption("#scenario", "plain");
			await waitReady();
			await expect(target.locator(".dg-code-tab")).toHaveCount(0);
			await expect(target.locator(".dg-code-gutter")).toHaveCount(0);
			await expect(target.locator("[data-slot='code-block-content'][data-numbered]")).toHaveCount(0);

			// 6. Scroll Progress
			await openDemo("scroll-progress");
			await snap("scroll-progress");
			await target.getByRole("button", { name: "100%" }).click();
			await expect(target.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
			await expect(target.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "100%");
			await expect(target.locator(".dg-sp-label")).toContainText("100");
			await source.getByRole("button", { name: "100%" }).click();
			await expect(source.locator("body > ol")).toContainText("100");
			await refPane.getByRole("button", { name: "50%" }).click();
			await expect(refPane.getByText(/Progress: (49|50|51)%/)).toBeVisible();
			await page.selectOption("#scenario", "no-label");
			await waitReady();
			await expect(target.locator(".dg-sp-label")).toHaveCount(0);

			expect(errors).toEqual([]);
			console.log(`PASS ${fw} ${dark ? "dark/280/reduce" : "light/wide"} (all 6 data demos)`);
			await page.close();
		}
	}
	console.log("ALL DATA GROUP CHECKS PASSED");
} finally {
	await browser.close();
}
