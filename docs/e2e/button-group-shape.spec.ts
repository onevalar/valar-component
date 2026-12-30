import { expect, test, type Locator } from "@playwright/test";

/**
 * Shape rule: action text buttons are pills whether standalone or grouped.
 * Horizontal groups containing a text button keep pill outer ends; icon-only,
 * vertical and input/select groups keep the theme radius on both ends.
 */
type GroupShape = { kids: string; variant: string; start: number; end: number };

for (const colorScheme of ["light", "dark"] as const) {
	test(`Button Group outer ends follow the button shape rule in ${colorScheme}`, async ({
		page,
	}) => {
		await page.emulateMedia({ colorScheme });
		await page.setViewportSize({ width: 1200, height: 900 });
		await page.goto("/docs/components/button-group");
		await page.locator("[data-slot=button-group] [data-size]").first().waitFor();

		const groups: GroupShape[] = await page
			.locator("main [data-slot=button-group]")
			.evaluateAll((nodes) =>
				nodes
					.filter((node) => node.getAttribute("data-orientation") === "horizontal")
					.map((node) => {
						const kids = [...node.children].filter(
							(child) =>
								child instanceof HTMLElement &&
								child.dataset.slot &&
								child.dataset.slot !== "button-group-separator"
						) as HTMLElement[];
						const first = kids[0];
						const last = kids[kids.length - 1];
						return {
							kids: kids.map((kid) => `${kid.dataset.slot}:${kid.dataset.size ?? ""}`).join(","),
							variant: node.getAttribute("data-variant") ?? "",
							start: parseFloat(getComputedStyle(first).borderStartStartRadius),
							end: parseFloat(getComputedStyle(last).borderEndEndRadius),
						};
					})
			);

		const textGroups = groups.filter(
			(group) =>
				group.variant === "default" &&
				/(^|,)(button|[a-z-]+-trigger):(default|xs|sm|lg)(,|$)/.test(group.kids) &&
				!/input|select/.test(group.kids)
		);
		expect(textGroups.length).toBeGreaterThanOrEqual(5);
		for (const group of textGroups) {
			expect(group.start, group.kids).toBeGreaterThanOrEqual(16);
			expect(group.end, group.kids).toBeGreaterThanOrEqual(16);
		}

		const contentGroups = groups.filter((group) => /input|select-trigger/.test(group.kids));
		expect(contentGroups.length).toBeGreaterThanOrEqual(2);
		for (const group of contentGroups) {
			if (group.start >= 16) continue; // composer demo opts into its own pill styling
			expect(group.start, group.kids).toBeLessThan(14);
			expect(group.end, group.kids).toBe(group.start);
		}

		const iconOnly = groups.filter(
			(group) => group.kids && group.kids.split(",").every((kid) => /:icon/.test(kid))
		);
		for (const group of iconOnly.filter((g) => g.variant === "default" && g.start < 16)) {
			expect(group.end, group.kids).toBe(group.start);
		}

		const vertical = page
			.locator("main [data-slot=button-group][data-orientation=vertical]")
			.first();
		const verticalTop = await vertical
			.locator("[data-slot=button]")
			.first()
			.evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius));
		expect(verticalTop).toBeLessThan(14);
	});
}

async function corners(control: Locator) {
	return control.evaluate((el) => {
		const s = getComputedStyle(el);
		return [
			s.borderStartStartRadius,
			s.borderEndStartRadius,
			s.borderStartEndRadius,
			s.borderEndEndRadius,
		].map(parseFloat);
	});
}

// An SDK popup may be mounted directly after the trigger, including during its exit.
// Verify the visible controls and the entire floating surface while the menu is open.
for (const [colorScheme, width] of [
	["dark", 1200],
	["light", 360],
] as const) {
	test(`Button keeps the split trigger and floating menu separate in ${colorScheme}`, async ({
		page,
	}) => {
		await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
		await page.setViewportSize({ width, height: 840 });
		await page.goto("/zh/docs/components/button");
		const group = page.getByRole("group", { name: "稍后提醒和更多消息操作" });
		const trigger = group.getByRole("button", { name: "更多选项" });
		const first = group.getByRole("button", { name: "稍后提醒", exact: true });
		await trigger.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
		const before = await corners(trigger);
		expect(before.slice(0, 2)).toEqual([0, 0]);
		expect(before[2]).toBeGreaterThanOrEqual(16);
		expect(before[2]).toBe(before[3]);
		const firstBox = (await first.boundingBox())!;
		const anchor = (await trigger.boundingBox())!;
		expect(anchor.x).toBeCloseTo(firstBox.x + firstBox.width, 1);
		if (width === 360) await trigger.press("Enter");
		else await trigger.click();
		const menu = page.getByRole("menu");
		await expect(menu).toBeVisible();
		await expect(trigger).toHaveAttribute("aria-expanded", "true");
		expect.soft(await corners(trigger)).toEqual(before);
		expect.soft(await corners(menu)).toEqual([12, 12, 12, 12]);
		const borders = await menu.evaluate((el) => {
			const style = getComputedStyle(el);
			return [
				style.borderLeftWidth,
				style.borderRightWidth,
				style.borderTopWidth,
				style.borderBottomWidth,
			].map(parseFloat);
		});
		expect.soft(Math.min(...borders)).toBeGreaterThan(0);
		expect.soft(new Set(borders).size).toBe(1);
		expect(await trigger.boundingBox()).toEqual(anchor);
		const popup = (await menu.boundingBox())!;
		// The floating surface snaps to device pixels even on a half-pixel anchor.
		expect(Math.abs(popup.x + popup.width - anchor.x - anchor.width)).toBeLessThanOrEqual(0.5);
		expect(Math.abs(popup.y - anchor.y - anchor.height - 4)).toBeLessThanOrEqual(0.5);
		await page.keyboard.press("Escape");
		await expect(menu).toBeHidden();
		await expect(trigger).toBeFocused();
		expect(await corners(trigger)).toEqual(before);
	});
}

test("Button Group preserves both pill and regular split ends when a popup opens", async ({
	page,
}) => {
	await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
	await page.setViewportSize({ width: 1080, height: 820 });
	await page.goto("/zh/docs/components/button-group");
	for (const name of ["选择编程工具", "更多会话操作", "打开任务面板"]) {
		const trigger = page.getByRole("button", { name, exact: true });
		await trigger.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
		const before = await corners(trigger);
		expect(before[2]).toBeGreaterThanOrEqual(14);
		await trigger.click();
		await expect(trigger).toHaveAttribute("aria-expanded", "true");
		expect.soft(await corners(trigger), name).toEqual(before);
		if (name !== "打开任务面板") {
			const menu = page.getByRole("menu");
			await expect(menu).toBeVisible();
			expect.soft(await corners(menu), name).toEqual([12, 12, 12, 12]);
		}
		await page.keyboard.press("Escape");
		await expect(trigger).toHaveAttribute("aria-expanded", "false");
		await expect(trigger).toBeFocused();
	}
});

test("a saved Button Group radius follows controls, never the adjacent listbox or menu", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1200, height: 860 });
	await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
	await page.goto("/zh/docs/components/button-group?playground=1");
	const editor = page.locator('[data-playground="button-group"]');
	const current = editor.locator("[data-tuning-current]");
	const format = current.getByRole("combobox", { name: "导出格式" });
	await expect(format).toBeVisible();
	expect(await corners(format)).toEqual([0, 0, 8, 8]);
	await editor.locator("[data-component-parameter=joinedRadius]").getByRole("combobox").click();
	await page.getByRole("option", { name: /^sm ·/ }).click();
	expect.soft(await corners(format)).toEqual([0, 0, 6, 6]);
	await format.click();
	await expect(page.getByRole("option", { name: "SVG" })).toBeVisible();
	expect.soft(await corners(format)).toEqual([0, 0, 6, 6]);
	expect(await corners(page.getByRole("listbox"))).toEqual([12, 12, 12, 12]);
	await page.keyboard.press("Escape");
	await expect(format).toBeFocused();
	await editor.getByRole("button", { name: "版本与备份" }).click();
	await editor.getByRole("textbox", { name: /版本名称/ }).fill("Rounded ends");
	await editor.getByRole("button", { name: "保存版本", exact: true }).click();
	await expect(
		editor.getByRole("status").filter({ hasText: "已保存「Rounded ends」" })
	).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(editor).toBeHidden();
	const trigger = page.getByRole("button", { name: "更多选项", exact: true });
	await trigger.click();
	const menu = page.getByRole("menu");
	await expect(menu).toBeVisible();
	expect.soft(await corners(trigger)).toEqual([0, 0, 6, 6]);
	expect(await corners(menu)).toEqual([12, 12, 12, 12]);
	await page.keyboard.press("Escape");
	await expect(trigger).toBeFocused();
});
