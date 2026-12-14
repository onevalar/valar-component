import {
	chromium,
	expect,
} from "../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";
import { readFileSync } from "node:fs";

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
	for (const framework of ["react", "vue", "svelte"])
		for (const theme of ["light", "dark"]) {
			const page = await browser.newPage({
				viewport: { width: 960, height: 640 },
				deviceScaleFactor: 2,
				reducedMotion: "reduce",
			});
			const playground = framework === "svelte";
			await page.goto(
				playground
					? "http://127.0.0.1:5188/"
					: `http://127.0.0.1:5186/framework-previews/${framework}/index.html?example=number-field&theme=${theme}`,
			);
			await page.waitForSelector("button[data-slot=button]");
			await page.waitForLoadState("networkidle");
			if (playground && theme === "dark") await page.locator("header button").click();
			await page.mouse.move(900, 600);
			await page.waitForFunction(
				(t) => document.documentElement.classList.contains("dark") === (t === "dark"),
				theme,
			);
			await page.evaluate(() => document.fonts.ready);
			await page.waitForTimeout(500);
			const file = `${framework}-${theme}.png`;
			const screenshot = await page.screenshot({
				animations: "disabled",
				path: process.env.CAPTURES ? `${process.env.CAPTURES}/${file}` : undefined,
			});
			expect(
				screenshot.equals(readFileSync(new URL(`./baseline/${file}`, import.meta.url))),
				file,
			).toBe(true);
			console.log(file, "identical");
			await page.close();
		}
} finally {
	await browser.close();
}
