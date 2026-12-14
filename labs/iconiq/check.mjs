import { mkdirSync } from "node:fs";
import { format } from "./digits.ts";
import {
	chromium,
	expect,
} from "../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

expect(format(NaN)).toBe("0");
expect(format(-7, 4)).toBe("-0007");
expect(format(1234.6, undefined, "de-DE")).toBe("1.235");
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const captures = process.env.CAPTURES;
if (captures) mkdirSync(captures, { recursive: true });
try {
	for (const fw of ["svelte", "react", "vue"])
		for (const dark of [false, true]) {
			const p = await browser.newPage({
				viewport: { width: 1280, height: 830 },
				deviceScaleFactor: 2,
				reducedMotion: dark ? "reduce" : "no-preference",
			});
			const errors = [];
			p.on("pageerror", (e) => errors.push(e.message));
			p.on("response", (r) => {
				if (r.status() >= 400) errors.push(r.url());
			});
			p.on("console", (m) => {
				if (m.type() === "error") errors.push(m.text());
			});
			await p.goto(process.env.LABS_URL || "http://127.0.0.1:5238/");
			const [source, target, reference] = [0, 1, 2].map((i) =>
				p.locator("iframe").nth(i).contentFrame()
			);
			const ready = async () => {
				await expect(p.locator("form button")).toBeEnabled({ timeout: 12000 });
				expect(await target.locator("title").textContent()).toBe(
					`Valar · ${{ svelte: "Svelte", vue: "Vue", react: "React" }[fw]}`
				);
				expect(await source.locator("title").textContent()).toBe("Iconiq · React");
				const sizes = await p.evaluate(() =>
					Array.from(frames, (f) => [
						f.innerWidth,
						f.document.documentElement.scrollWidth,
						f.document.documentElement.classList.contains("dark"),
					])
				);
				for (const size of sizes) expect(size).toEqual([sizes[0][0], sizes[0][0], dark]);
			};
			async function capture(name) {
				if (captures)
					await p.screenshot({ path: `${captures}/${fw}-${dark ? "dark" : "light"}-${name}.png` });
			}
			await p.selectOption("#framework", fw);
			if (dark) {
				await p.click("#theme");
				await p.check("#compact");
			}
			await ready();
			await capture("default");
			console.log(fw, dark ? "dark/280/reduce" : "light/wide", "toolbar");
			for (const pane of [source, target]) {
				const edit = pane.getByRole("textbox"),
					bar = pane.getByRole("toolbar");
				await edit.click();
				await p.keyboard.press("Control+a");
				await expect(bar).toBeVisible();
				await bar.getByRole("button").first().click();
				await expect(edit.locator("b").first()).toBeVisible();
				await expect(pane.locator("ol")).toContainText("bold");
				if (pane === source) {
					await expect(target.locator("ol")).toBeEmpty();
					continue;
				}
				await p.keyboard.press("Control+i");
				await expect(edit.locator("i").first()).toBeVisible();
				await p.keyboard.press("Tab");
				await expect(bar.getByRole("button").first()).toBeFocused();
				await p.keyboard.press("ArrowRight");
				await expect(bar.getByRole("button").nth(1)).toBeFocused();
				await p.keyboard.press("End");
				await expect(bar.getByRole("button").last()).toBeFocused();
				await capture("toolbar");
				const layout = await bar.evaluate((b) => {
					const [first, second] = Array.from(b.children, (c) => c.getBoundingClientRect());
					const box = b.getBoundingClientRect();
					return [
						box.left >= 8 && box.right <= innerWidth - 8 && box.top >= 8,
						second.left - first.right,
						first.width,
						first.height,
					];
				});
				console.log("bar inside / gap / size", layout);
				expect(layout.slice(0, 2)).toEqual([true, 4]);
				await p.keyboard.press("Enter");
				await expect(edit.locator("u").first()).toBeVisible();
				await p.keyboard.press("Escape");
				await expect(bar).toBeHidden();
				await expect(edit).toBeFocused();
				await p.keyboard.press("Control+a");
				await expect(bar).toBeVisible();
				await p.keyboard.press("Tab");
				await expect(bar.getByRole("button").first()).toBeFocused();
				await p.keyboard.press("Tab");
				await expect(target.locator("ol summary").first()).toBeFocused();
				await expect(bar).toBeHidden();
				await p.keyboard.press("Tab");
				await expect(target.locator("ol summary").nth(1)).toBeFocused();
			}
			await reference.getByRole("button").first().click();
			await expect(reference.getByRole("button").first()).toHaveAttribute("aria-pressed", "true");
			await p.selectOption("#scenario", "disabled");
			await ready();
			await expect(target.locator(".editor")).toHaveAttribute("contenteditable", "false");
			await expect(target.getByRole("textbox")).toBeDisabled();
			await p.click("#next");
			await expect(p.locator("#catalog")).toHaveValue("wheel");
			await ready();
			console.log("wheel");
			for (const pane of [source, target]) {
				const list = pane.getByRole("listbox");
				await list.press("ArrowDown");
				await expect(pane.locator("ol")).toContainText('commit ["13:00"');
				if (pane === source) {
					await expect(target.locator("ol")).toBeEmpty();
					continue;
				}
				await expect(pane.locator("li")).toHaveCount(2);
				await expect(pane.locator("input")).toHaveValue("13:00");
				const center = async () =>
					list.evaluate((n) => {
						const cell = n.querySelector("[aria-selected=true]").getBoundingClientRect();
						return cell.y + cell.height / 2 - n.getBoundingClientRect().y - n.clientHeight / 2;
					});
				expect(await center()).toBeCloseTo(0);
				expect(
					await list.locator("#hour-6").evaluate((n) => n.getBoundingClientRect().height)
				).toBeLessThan(32);
				await capture("wheel");
				for (const [key, time] of [
					["End", "16:00"],
					["ArrowDown", "16:00"],
					["Home", "08:00"],
					["PageDown", "13:00"],
					["PageUp", "08:00"],
				]) {
					await list.press(key);
					await expect(pane.locator("[aria-selected=true]")).toHaveText(time);
				}
				await expect.poll(center).toBeCloseTo(0);
				await list.hover();
				await p.mouse.wheel(0, 100);
				await expect(pane.locator("input")).toHaveValue("09:00");
				await expect(pane.locator("ol")).toContainText('commit ["09:00"');
				const { x, y } = await list.boundingBox();
				await p.mouse.move(x + 60, y + 80);
				await p.mouse.down();
				await p.mouse.move(x + 60, y + 70);
				expect(await center()).toBeLessThan(-9);
				await p.mouse.move(x + 60, y + 16, { steps: 6 });
				await p.waitForTimeout(90);
				await p.mouse.up();
				await expect(pane.locator("input")).toHaveValue("11:00");
				await p.mouse.click(x + 60, y + 48);
				await expect(pane.locator("input")).toHaveValue("10:00");
				await expect.poll(center).toBeCloseTo(0);
				await p.mouse.move(x + 60, y + 80);
				await p.mouse.down();
				await p.mouse.move(x + 60, y + 48, { steps: 2 });
				await p.mouse.up();
				if (dark) expect(await center()).toBeCloseTo(0);
				else await expect(pane.locator("input")).not.toHaveValue("11:00");
				await list.press("Home");
				await expect.poll(center).toBeCloseTo(0);
				await expect(pane.locator("input")).toHaveValue("08:00");
			}
			await reference.locator("select").selectOption("15:00");
			await expect(reference.locator("select")).toHaveValue("15:00");
			await target.getByRole("listbox").press("End");
			await p.check("#reduce");
			await ready();
			await expect(target.locator("input")).toHaveValue("16:00");
			await expect(target.locator("ol")).toContainText('commit ["16:00"');
			await expect(reference.locator("select")).toHaveValue("15:00");
			await p.uncheck("#reduce");
			await p.selectOption("#scenario", "bounds");
			await ready();
			for (const pane of [source, target]) {
				const list = pane.getByRole("listbox");
				await list.press("Home");
				await expect(pane.locator("input")).toHaveValue("09:00");
				await list.press("End");
				await expect(pane.locator("input")).toHaveValue("14:00");
				await list.press("ArrowDown");
				await expect(pane.locator("input")).toHaveValue("14:00");
			}
			await p.selectOption("#scenario", "disabled");
			await ready();
			await expect(target.locator("input")).toBeDisabled();
			await capture("disabled");
			await p.selectOption("#scenario", "empty");
			await ready();
			await expect(target.locator("main")).toContainText("无可选时间");
			await capture("empty");
			await p.click("#browse");
			await p.fill("#search", "Rolling Digits");
			await p.press("#search", "Enter");
			await expect(p.locator("#catalog")).toHaveValue("digits");
			await ready();
			console.log("digits");
			const typography = (n) => {
				const s = getComputedStyle(n);
				return [
					s.fontFamily,
					s.fontSize,
					s.lineHeight,
					s.fontWeight,
					s.fontVariantNumeric,
					s.letterSpacing,
					s.color,
				];
			};
			const ruler = reference.getByRole("slider");
			await expect(ruler).toHaveAttribute("aria-valuetext", "999");
			expect(await target.locator(".readout i").first().evaluate(typography)).toEqual(
				await reference.getByText("999", { exact: true }).first().evaluate(typography)
			);
			await ruler.press("ArrowRight");
			await expect(ruler).toHaveAttribute("aria-valuetext", "1,000");
			for (const pane of [source, target]) {
				await pane.getByRole("button", { name: "+1", exact: true }).press("Enter");
				await expect(pane.locator("[aria-live=polite]")).toHaveText("1,000");
				await expect(pane.locator("ol")).toContainText("complete");
			}
			await expect(source.locator(".readout > span > [aria-hidden=true]")).toHaveText("1,000");
			await capture("digits");
			const mode = target.getByRole("button", { name: "滚动显示" });
			await expect(mode).toHaveAttribute("aria-pressed", "false");
			await mode.press("Space");
			await expect(mode).toHaveAttribute("aria-pressed", "true");
			await expect(mode).toBeFocused();
			await p.click("#theme");
			await expect(mode).toHaveAttribute("aria-pressed", "true");
			for (const pane of [source, target, reference])
				await expect(pane.locator("html")).toHaveClass(!dark ? /dark/ : /^(?!.*dark)/);
			await p.click("#theme");
			await expect(target.locator("[aria-live]")).toHaveText("1,000");
			await expect(target.locator("li")).toHaveCount(1);
			await p.click("form button");
			await expect(ruler).toHaveAttribute("aria-valuetext", "999");
			await p.fill("form input", "0");
			await p.click("form button");
			for (const pane of [source, target])
				await expect(pane.locator("[aria-live=polite]")).toHaveText("0");
			await expect(ruler).toHaveAttribute("aria-valuetext", "0");
			await p.click("#reset");
			await ready();
			await expect(target.locator("[aria-live=polite]")).toHaveText("999");
			await p.selectOption("#scenario", "pad");
			await ready();
			for (const pane of [source, target])
				await expect(pane.locator("[aria-live=polite]")).toHaveText("-0007");
			await mode.click();
			await expect(target.locator("[aria-live]")).toHaveText("-0007");
			const durations = await target
				.locator(".actions button")
				.last()
				.evaluate(async (button) => {
					button.click();
					await new Promise(requestAnimationFrame);
					return document
						.querySelector(".readout")
						.getAnimations({ subtree: true })
						.map((a) => a.effect.getTiming().duration);
				});
			expect(durations).toEqual(dark ? [] : [150, 150]);
			await expect(target.locator(".readout [aria-hidden=true]")).toHaveText("0093");
			await expect(target.locator("li")).toHaveCount(1);
			await target
				.locator(".actions button")
				.nth(1)
				.evaluate(async (button) => {
					button.click();
					await new Promise(requestAnimationFrame);
					button.click();
				});
			await expect(target.locator("[aria-live]")).toHaveText("0095");
			await expect(target.locator("li")).toHaveCount(dark ? 3 : 2);
			await target.locator(".actions button").nth(1).evaluate(async (button) => {
				button.click();
				await new Promise(requestAnimationFrame);
				document.querySelector("button[aria-pressed]").click();
			});
			await expect(mode).toHaveAttribute("aria-pressed", "false");
			await expect(target.locator("[aria-live]")).toHaveText("0096");
			await expect(target.locator("li")).toHaveCount(dark ? 4 : 3);
			await p.setViewportSize({ width: 390, height: 800 });
			await expect.poll(() => p.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
			expect(errors).toEqual([]);
			await p.close();
		}
} finally {
	await browser.close();
}
