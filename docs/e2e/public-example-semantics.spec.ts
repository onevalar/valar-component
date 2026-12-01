import { expect, test } from "@playwright/test";

test("each public OTP example names the real input and explains invalid codes", async ({
	page,
}) => {
	await page.goto("/docs/components/input-otp", { waitUntil: "networkidle" });
	const panel = page.getByRole("tabpanel");
	const inputs = panel.locator('input[autocomplete="one-time-code"]');
	await expect(inputs).toHaveCount(9);
	for (const input of await inputs.all()) await expect(input).toHaveAccessibleName(/\S/);
	for (const label of ["Digits Only", "Verification code"]) {
		await panel.locator("label").filter({ hasText: label }).click();
		await expect(inputs.and(page.locator(":focus"))).toHaveAccessibleName(label);
	}
	const invalid = inputs.and(panel.locator('[aria-invalid="true"]'));
	await expect(invalid).toHaveAccessibleDescription(/expired/i);
	await expect(panel.getByRole("alert").filter({ hasText: /expired/i })).toBeVisible();
});

test("each public native select has an accessible name including disabled and invalid examples", async ({
	page,
}) => {
	await page.goto("/docs/components/native-select", { waitUntil: "networkidle" });
	const selects = page.getByRole("tabpanel").getByRole("combobox");
	await expect(
		selects.and(page.getByRole("combobox", { name: "Status", exact: true }))
	).toBeVisible();
	await expect(
		selects.and(page.getByRole("combobox", { name: "Department", exact: true }))
	).toBeVisible();
	await expect(selects.and(page.locator(":disabled"))).toHaveAccessibleName("Fruit");
	await expect(selects.and(page.locator('[aria-invalid="true"]'))).toHaveAccessibleName("Fruit");
});

test("each public button group, including nested groups, has a distinct name", async ({ page }) => {
	await page.goto("/docs/components/button-group", { waitUntil: "networkidle" });
	const groups = page.getByRole("tabpanel").locator('[data-slot="button-group"]');
	await expect(groups).toHaveCount(23);
	for (const group of await groups.all()) await expect(group).toHaveAccessibleName(/\S/);
	const names = await groups.evaluateAll((nodes) => nodes.map((node) => node.ariaLabel));
	expect(new Set(names).size).toBe(names.length);
});

test("the email filter has a persistent label and the header reports the actual row order", async ({
	page,
}) => {
	await page.goto("/docs/components/data-table", { waitUntil: "networkidle" });
	const panel = page.getByRole("tabpanel");
	const filter = panel.getByRole("textbox", { name: "Filter by email" });
	await panel.getByText("Filter by email", { exact: true }).click();
	await expect(filter).toBeFocused();
	await filter.fill("carmella");
	await expect(panel.locator("tbody tr")).toHaveCount(1);
	await expect(panel.locator("tbody")).toContainText(/carmella@example.com/i);
	await filter.fill("");
	await expect(panel.locator("tbody tr")).toHaveCount(5);
	const header = panel.getByRole("columnheader", { name: "Sort by Email" });
	const sort = header.getByRole("button", { name: "Sort by Email" });
	const firstRow = panel.locator("tbody tr").first();
	await expect(header).toHaveAttribute("aria-sort", "none");
	await sort.press("Enter");
	await expect(header).toHaveAttribute("aria-sort", "ascending");
	await expect(firstRow).toContainText(/abe45@example.com/i);
	await sort.press("Space");
	await expect(header).toHaveAttribute("aria-sort", "descending");
	await expect(firstRow).toContainText(/silas22@example.com/i);
	await sort.click();
	await expect(header).toHaveAttribute("aria-sort", "none");
	await expect(firstRow).toContainText(/ken99@example.com/i);
});
