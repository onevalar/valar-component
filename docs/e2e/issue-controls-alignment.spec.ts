import { expect, test, type Locator } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

async function expectIconButton(button: Locator, size: number) {
	await expect(button).toHaveCSS("width", `${size}px`);
	await expect(button).toHaveCSS("height", `${size}px`);
	await expect(button.locator("svg")).toHaveCSS("width", "14px");
	await expect(button.locator("svg")).toHaveCSS("height", "14px");
}

test("issue composer aligns metadata independently of its title and keeps the footer label clickable", async ({
	page,
}) => {
	await page.goto("/view/new-issue-01", { waitUntil: "networkidle" });
	await page.getByRole("button", { name: "New issue", exact: true }).click();
	const dialog = page.getByRole("dialog", { name: "New issue" });
	const chip = dialog.getByRole("button", { name: "Status · Backlog" });
	await expect(chip).toHaveCSS("padding-inline-start", "6px");
	await expect(chip.locator("svg")).toHaveCSS("width", "14px");
	const left = (await dialog.boundingBox())!.x;
	expect((await chip.boundingBox())!.x - left).toBe(13);
	expect((await dialog.getByRole("textbox", { name: "Title" }).boundingBox())!.x - left).toBe(20);
	await expect(dialog.getByRole("textbox", { name: "Description" })).toHaveCSS(
		"line-height",
		"22.5px"
	);
	await expectIconButton(dialog.getByRole("button", { name: "Add attachment" }), 28);
	const toggle = dialog.getByRole("switch", { name: "Create more" });
	const label = dialog.getByText("Create more", { exact: true });
	const switchBox = (await toggle.boundingBox())!;
	expect((await label.boundingBox())!.x - (switchBox.x + switchBox.width)).toBe(6);
	await label.click();
	await expect(toggle).toBeChecked();
});

test("Inbox preserves compact unread and comment actions and insets the emoji search", async ({
	page,
}) => {
	await page.goto("/view/inbox-01", { waitUntil: "networkidle" });
	const unread = page.getByRole("button", { name: "Show unreads only" });
	await expectIconButton(unread, 28);
	await unread.click();
	await expect(page.getByRole("button", { name: "Show read" })).toHaveAttribute(
		"aria-pressed",
		"true"
	);
	await page.locator("[data-notification]").first().click();
	const composer = page.getByRole("form", { name: "New comment" });
	await expectIconButton(composer.getByRole("button", { name: "Attach files to comment" }), 28);
	await expectIconButton(composer.getByRole("button", { name: "Post comment" }), 24);
	await page.getByRole("button", { name: "React to issue" }).click();
	const panel = page.getByRole("dialog", { name: "Choose emoji" });
	const search = panel.getByRole("searchbox", { name: "Search emoji" });
	await expect(search).toBeFocused();
	await expect(panel).toHaveCSS("border-radius", "8px");
	await expect(search).toHaveCSS("border-radius", "6px");
	await expect(search).toHaveCSS("height", "28px");
	const outer = (await panel.boundingBox())!;
	const inner = (await search.boundingBox())!;
	expect(inner.x - outer.x).toBe(5);
	expect(outer.x + outer.width - inner.x - inner.width).toBe(5);
});
