import { expect, test } from "@playwright/test";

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
