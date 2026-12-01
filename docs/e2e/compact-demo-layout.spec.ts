import { expect, test, type Locator } from "@playwright/test";

// Resize the demo's host, not the window: a narrow column can use desktop media queries.
async function resizeHost(host: Locator, width: number) {
	await host.evaluate((el, w) => {
		Object.assign((el as HTMLElement).style, {
			width: `${w}px`,
			paddingInline: "0",
			borderInlineWidth: "0",
			flexShrink: "0",
		});
	}, width);
}

async function bounds(locator: Locator) {
	return locator.evaluate((el) => {
		const { left, right, top, width, height } = el.getBoundingClientRect();
		return { left, right, top, width, height };
	});
}

async function expectInside(host: Locator, child: Locator) {
	const [parent, box] = await Promise.all([bounds(host), bounds(child)]);
	expect(box.width).toBeGreaterThan(0);
	expect(box.left).toBeGreaterThanOrEqual(parent.left - 1);
	expect(box.right).toBeLessThanOrEqual(parent.right + 1);
}

test("long issue title shrinks without losing its date or keyboard destination", async ({
	page,
}) => {
	await page.goto("/docs/components/item");
	const list = page.getByRole("list", { name: "Created issues" });
	const host = list.locator("../..");
	await resizeHost(host, 320);
	const row = list.getByRole("link", { name: /DS-42/ });
	const title = row.locator('[data-slot="item-title"]');
	await expectInside(host, row);
	expect((await bounds(row)).height).toBe(44);
	expect(await title.evaluate((el) => el.clientWidth < el.scrollWidth)).toBe(true);
	expect(
		(await bounds(row.locator("time"))).left - (await bounds(title)).right
	).toBeGreaterThanOrEqual(8);
	await row.press("Enter");
	await expect(page.getByRole("region", { name: await title.innerText() })).toBeFocused();
});

test("carousel reserves both arrow gutters at desktop, narrow-host and mobile sizes", async ({
	page,
}) => {
	await page.goto("/docs/components/carousel");
	const carousel = page.getByRole("region", { name: "Numbered slides" });
	const host = page.locator("[data-tuning-current]").filter({ has: carousel });
	const [prev, next] = [carousel.getByRole("button").first(), carousel.getByRole("button").last()];
	for (const [window, column, expected] of [
		[1280, 512, 320],
		[1280, 320, 224],
		[390, 320, 192],
	]) {
		await page.setViewportSize({ width: window, height: 800 });
		await resizeHost(host, column);
		await expectInside(host, prev);
		await expectInside(host, next);
		expect((await bounds(carousel)).width).toBe(expected);
		expect((await bounds(prev)).right).toBeLessThan((await bounds(carousel)).left);
		expect((await bounds(next)).left).toBeGreaterThan((await bounds(carousel)).right);
		await next.click();
		const slides = carousel.locator('[data-slot="carousel-item"]');
		await expect(slides.nth(1)).toHaveAttribute("data-active", "");
		await prev.click();
		await expect(slides.first()).toHaveAttribute("data-active", "");
	}
});

test("narrow desktop navigation keeps all triggers, panel links and Docs reachable", async ({
	page,
}) => {
	await page.goto("/docs/components/navigation-menu");
	const host = page
		.locator("[data-tuning-current]")
		.filter({ has: page.getByRole("button", { name: "Getting started" }) });
	const docs = host.getByRole("link", { name: "Docs", exact: true });
	await resizeHost(host, 512);
	expect((await bounds(docs)).top).toBeCloseTo(
		(await bounds(host.getByRole("button").first())).top,
		-1
	);
	await resizeHost(host, 320);
	for (const label of ["Getting started", "Components", "With Icon"]) {
		await expectInside(host, host.getByRole("button", { name: label }));
	}
	await expectInside(host, docs);
	await host.getByRole("button", { name: "Components" }).press("Enter");
	const tooltip = host.getByRole("link", { name: /^Tooltip/ });
	await expect(tooltip).toBeVisible();
	await expectInside(host, tooltip);
	await tooltip.press("Enter");
	await expect(page).toHaveURL(/\/docs\/components\/tooltip\/?$/);
});

test("mobile navigation keeps the compact bar and exposes component destinations", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 800 });
	await page.goto("/docs/components/navigation-menu");
	const host = page
		.locator("[data-tuning-current]")
		.filter({ has: page.getByRole("button", { name: "Getting started" }) });
	await expect(host.getByRole("button", { name: "Components" })).toBeHidden();
	await host.getByRole("button", { name: "Getting started" }).press("Enter");
	const links = host.getByRole("list", { name: "Components" }).getByRole("link");
	await expect(links).toHaveCount(6);
	await expectInside(host, links.last());
	await links.last().press("Enter");
	await expect(page).toHaveURL(/\/docs\/components\/tooltip\/?$/);
});

test("split button outer corners mirror in RTL without rounding the seam", async ({ page }) => {
	await page.goto("/docs/components/button-group");
	const split = page.getByRole("group", { name: "Split button actions" });
	const pill = page.getByRole("group", { name: "Issue prompt actions" });
	for (const group of [split, pill]) {
		for (const direction of ["ltr", "rtl"]) {
			await group.evaluate((el, dir) => el.setAttribute("dir", dir), direction);
			const buttons = group.getByRole("button");
			const [left, right] =
				direction === "ltr" ? [buttons.first(), buttons.last()] : [buttons.last(), buttons.first()];
			expect((await bounds(left)).right).toBeLessThanOrEqual((await bounds(right)).left + 1);
			for (const edge of ["top", "bottom"]) {
				await expect(left).toHaveCSS(`border-${edge}-right-radius`, "0px");
				await expect(right).toHaveCSS(`border-${edge}-left-radius`, "0px");
				await expect(left).not.toHaveCSS(`border-${edge}-left-radius`, "0px");
				await expect(right).not.toHaveCSS(`border-${edge}-right-radius`, "0px");
			}
		}
	}
	await pill.getByRole("button", { name: "Choose coding tool" }).click();
	await page.getByRole("menuitemradio", { name: "Terminal" }).click();
	await pill.getByRole("button", { name: "Prepare issue prompt" }).click();
	await expect(page.getByText("Issue prompt prepared for Terminal.")).toBeVisible();
});
