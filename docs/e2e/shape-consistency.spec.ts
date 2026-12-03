import { expect, test, type Locator, type Page } from "@playwright/test";

/**
 * Shape and state consistency rules from standards/DESIGN.md#形状规则.
 * Each check guards an audit finding from 2026-12-02 where the same control
 * type changed shape, height or colour depending on where it was placed.
 */

const px = (value: string) => parseFloat(value);
const css = (locator: Locator, prop: string) =>
	locator.evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);

async function open(page: Page, path: string) {
	await page.goto(path);
	await page.locator("main [data-slot]").first().waitFor();
}

for (const colorScheme of ["light", "dark"] as const) {
	test.describe(`shape rules (${colorScheme})`, () => {
		test.beforeEach(async ({ page }) => {
			await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
			await page.setViewportSize({ width: 1200, height: 900 });
		});

		test("selection triggers share the input tier", async ({ page }) => {
			await open(page, "/docs/components/combobox");
			const triggers = page.locator("main [data-slot=combobox-trigger]");
			await expect(triggers.nth(1)).toBeVisible();
			const count = await triggers.count();
			let checked = 0;
			for (let i = 0; i < count; i++) {
				const trigger = triggers.nth(i);
				// Issue property pills (24 px) are a documented exception.
				if (px(await css(trigger, "height")) < 28) continue;
				await expect(trigger).toHaveCSS("height", "32px");
				await expect(trigger).toHaveCSS("border-top-left-radius", "8px");
				checked++;
			}
			expect(checked).toBeGreaterThan(0);

			await open(page, "/docs/components/native-select");
			const native = page
				.locator("main select[data-slot=native-select][data-size=default]")
				.first();
			await expect(native).toHaveCSS("height", "32px");
			await expect(native).toHaveCSS("border-top-left-radius", "8px");
		});

		test("text fields use 8 px corners", async ({ page }) => {
			await open(page, "/docs/components/textarea");
			const textarea = page
				.locator("main textarea[data-slot=textarea]:not([data-appearance=settings])")
				.first();
			await expect(textarea).toHaveCSS("border-top-left-radius", "8px");

			await open(page, "/docs/components/input-otp");
			const slot = page.locator("main [data-slot=input-otp-slot]").first();
			await expect(slot).toHaveCSS("border-top-left-radius", "8px");
		});

		test("input group keeps text buttons pill and icon buttons rectangular", async ({ page }) => {
			await open(page, "/docs/components/input-group");
			const buttons = page.locator("main [data-slot=input-group] button[data-size]");
			await expect(buttons.nth(8)).toBeVisible();
			const shapes = await buttons.evaluateAll((nodes) =>
				nodes
					// Demos that opt the whole group into a pill via --radius are excluded.
					.filter((node) => {
						const group = node.closest("[data-slot=input-group]");
						return !group || parseFloat(getComputedStyle(group).borderTopLeftRadius) < 100;
					})
					.map((node) => ({
						size: node.getAttribute("data-size") ?? "",
						explicitPill:
							node.getAttribute("data-shape") === "pill" || node.className.includes("rounded-full"),
						radius: parseFloat(getComputedStyle(node).borderTopLeftRadius),
					}))
			);
			const text = shapes.filter((s) => !s.size.startsWith("icon"));
			const icon = shapes.filter((s) => s.size.startsWith("icon") && !s.explicitPill);
			expect(text.length).toBeGreaterThan(0);
			expect(icon.length).toBeGreaterThan(0);
			for (const s of text) expect(s.radius, s.size).toBeGreaterThanOrEqual(12);
			for (const s of icon) expect(s.radius, s.size).toBeLessThan(12);

			const kbd = page.locator("main [data-slot=input-group] kbd").first();
			await expect(kbd).toHaveCSS("border-top-left-radius", "3px");
		});

		test("icon-only navigation buttons are rectangular", async ({ page }) => {
			await open(page, "/docs/components/calendar");
			const nav = page
				.locator(
					"main [data-slot=calendar] button[data-calendar-prev-button], main [data-calendar-prev-button]"
				)
				.first();
			expect(px(await css(nav, "border-top-left-radius"))).toBeLessThan(12);

			await page.setViewportSize({ width: 390, height: 900 });
			await open(page, "/docs/components/pagination");
			const previous = page
				.locator("main .cn-pagination-previous, main [data-pagination-prev]")
				.first();
			const box = await previous.boundingBox();
			expect(box!.width).toBeLessThanOrEqual(box!.height + 1);
			expect(px(await css(previous, "border-top-left-radius"))).toBeLessThan(12);
		});

		test("menu surfaces and hover card use their shared radii", async ({ page }) => {
			await open(page, "/docs/components/menubar");
			await page.locator("main [data-slot=menubar-trigger]").first().click();
			await expect(page.locator("[data-slot=menubar-content]").first()).toHaveCSS(
				"border-top-left-radius",
				"12px"
			);
			await page.keyboard.press("Escape");

			await open(page, "/docs/components/hover-card");
			const trigger = page.locator("main [data-slot=hover-card-trigger]").first();
			await trigger.hover();
			const card = page.locator("[data-slot=hover-card-content]").first();
			await expect(card).toBeVisible();
			const profile = await card.evaluate((el) => el.className.includes("197px"));
			if (!profile) await expect(card).toHaveCSS("border-top-left-radius", "8px");
		});

		test("pressed toggles share the ghost button pressed colour", async ({ page }) => {
			await open(page, "/docs/components/toggle");
			const toggle = page.locator("main [data-slot=toggle]").first();
			await toggle.click();
			await expect(toggle).toHaveAttribute("aria-pressed", "true");
			await expect(toggle).toHaveCSS(
				"background-color",
				colorScheme === "dark" ? "lch(18.634 1.075 272)" : "lch(94.854 0.5 282)"
			);
		});

		test("checkbox shows a single inset focus outline", async ({ page }) => {
			await open(page, "/docs/components/checkbox");
			const box = page.locator("main button[data-slot=checkbox]").first();
			await box.focus();
			await page.keyboard.press("Shift+Tab");
			await page.keyboard.press("Tab");
			await expect(box).toBeFocused();
			await expect(box).toHaveCSS("outline-style", "solid");
			const shadow = await css(box, "box-shadow");
			expect(shadow.includes("inset")).toBe(false);
		});
	});
}
