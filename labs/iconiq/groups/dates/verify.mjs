import { mkdirSync } from "node:fs";
import {
	addDays,
	addMonths,
	applyRangeDaySelection,
	getDateKey,
	getDatePickerPanelPosition,
	getMonthWeeks,
	normalizeRange,
	startOfMonth,
} from "./calendar-core.ts";
import {
	buildTimeLabelCells,
	formatTimezoneTime,
	getWorldTimezones,
	resolveTimezone,
	resolveTimezoneAriaLive,
	shouldDigitRollUp,
} from "./timezone-core.ts";
import {
	chromium,
	expect,
} from "../../../../apps/framework-comparison/node_modules/@playwright/test/index.mjs";

// ── Unit checks on shared core logic ──
expect(getDateKey(addMonths(new Date(2024, 0, 31), 1))).toBe("2024-02-29");
expect(getDateKey(addMonths(new Date(2025, 0, 31), 1))).toBe("2025-02-28");
expect(getMonthWeeks(new Date(2026, 11, 1), 0, true).length).toBe(6);
const swapped = normalizeRange({ from: new Date(2026, 5, 20), to: new Date(2026, 5, 10) });
expect(getDateKey(swapped.from)).toBe("2026-06-10");
expect(getDateKey(swapped.to)).toBe("2026-06-20");
const r1 = applyRangeDaySelection(new Date(2026, 5, 15), {});
expect(getDateKey(r1.from)).toBe("2026-06-15");
expect(r1.to).toBeUndefined();
const r2 = applyRangeDaySelection(new Date(2026, 5, 12), r1);
expect(getDateKey(r2.from)).toBe("2026-06-12");
expect(getDateKey(r2.to)).toBe("2026-06-15");

const flipped = getDatePickerPanelPosition({
	align: "start",
	panelHeight: 260,
	panelWidth: 212,
	side: "bottom",
	triggerRect: { top: 340, bottom: 380, left: 16, right: 228 },
	viewportHeight: 460,
	viewportWidth: 320,
});
expect(flipped.side).toBe("top");
expect(flipped.left).toBe(16);

expect(resolveTimezone("sf")).toBe("America/Los_Angeles");
expect(resolveTimezone("nyc")).toBe("America/New_York");
expect(resolveTimezone("Asia/Shanghai")).toBe("Asia/Shanghai");
expect(resolveTimezone("Mars/Olympus")).toBeNull();
const worldZones = getWorldTimezones();
expect(worldZones).toContain("Asia/Shanghai");
expect(worldZones).toContain("America/New_York");
expect(shouldDigitRollUp("8", "9")).toBe(true);
expect(shouldDigitRollUp("9", "0")).toBe(true);
expect(shouldDigitRollUp("5", "4")).toBe(false);
expect(resolveTimezoneAriaLive(undefined, true)).toBeUndefined();
expect(resolveTimezoneAriaLive(undefined, false)).toBe("polite");
expect(resolveTimezoneAriaLive("off", false)).toBeUndefined();

const sampleCells = buildTimeLabelCells("09:42:05 PM");
expect(sampleCells.filter((c) => c.kind === "digit").length).toBe(6);
expect(sampleCells.filter((c) => c.kind === "colon").length).toBe(2);

const fixedUtc = new Date(Date.UTC(2026, 11, 14, 15, 30, 45));
expect(
	formatTimezoneTime({
		date: fixedUtc,
		timeZone: "UTC",
		format: "24h",
		showZoneLabel: true,
		zoneName: "abbreviation",
		live: true,
	}),
).toContain("15:30:45");

console.log("Unit tests passed.");

// ── Real browser integration checks across Original + Svelte/React/Vue ──
const baseUrl = process.env.LABS_URL || "http://127.0.0.1:5238/";
const captures = process.env.CAPTURES;
if (captures) mkdirSync(captures, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
	const frameworks = ["svelte", "react", "vue"];
	const slugs = ["calendar", "date-picker", "week-calendar", "timezone"];

	for (const fw of frameworks) {
		const page = await browser.newPage({
			viewport: { width: 1280, height: 830 },
			deviceScaleFactor: 2,
		});
		const errors = [];
		page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
		page.on("response", (r) => {
			if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`);
		});
		page.on("console", (m) => {
			if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
		});

		const waitReady = async () => {
			await expect(page.locator("form button")).toBeEnabled({ timeout: 15000 });
			const sizes = await page.evaluate(() =>
				Array.from(frames, (f) => [
					f.innerWidth,
					f.document.documentElement.scrollWidth,
					f.document.documentElement.dataset.ready,
				]),
			);
			expect(sizes.length).toBe(3);
			for (const [w, sw, readyFlag] of sizes) {
				expect(readyFlag).toBe("true");
				expect(sw).toBeLessThanOrEqual(w + 1);
			}
		};

		const getPanes = () => [0, 1, 2].map((i) => page.locator("iframe").nth(i).contentFrame());

		const DAY_SEL =
			'.dates-cal-day, [data-slot="calendar-cell-trigger"], [data-slot="range-calendar-trigger"]';
		const ENABLED_DAY_SEL =
			'.dates-cal-day:not([disabled]):not([data-disabled]), [data-slot="calendar-cell-trigger"]:not([disabled]):not([data-disabled]), [data-slot="range-calendar-trigger"]:not([disabled]):not([data-disabled])';
		const DISABLED_DAY_SEL =
			'.dates-cal-day:disabled, .dates-cal-day[data-disabled], [data-slot="calendar-cell-trigger"][data-disabled], [data-slot="calendar-cell-trigger"]:disabled';

		// 1. Calendar (default + range + disabled)
		await page.goto(`${baseUrl}?demo=calendar`);
		await page.selectOption("#framework", fw);
		await waitReady();
		let [source, target] = getPanes();

		// Verify middle pane directly mounts official Valar Calendar
		await expect(target.locator('.dates-cal [data-slot="calendar"]')).toBeVisible();

		// Select day 15 in both source and target
		await source.locator("button:not([disabled])", { hasText: /^\s*15\s*$/ }).first().click();
		await expect(source.locator("body > ol")).toContainText("select");
		await target.locator(ENABLED_DAY_SEL, { hasText: /^\s*15\s*$/ }).first().click();
		await expect(target.locator("body > ol")).toContainText("select");
		await expect(target.locator('input[type="hidden"][name="event-date"]')).toHaveValue(/-15$/);
		await page.mouse.move(0, 0);
		const selectedDay = target.locator(DAY_SEL, { hasText: /^\s*15\s*$/ }).first();
		await selectedDay.evaluate((day) => Promise.all(day.getAnimations().map((a) => a.finished)));
		expect(await selectedDay.evaluate((day) => getComputedStyle(day).backgroundColor)).not.toBe("rgba(0, 0, 0, 0)");
		const textWidth = await selectedDay.evaluate((day) => {
			const range = document.createRange();
			range.selectNodeContents(day);
			return range.getBoundingClientRect().width / day.clientWidth;
		});
		expect(textWidth, "Two digits should fit with space on both sides").toBeLessThan(0.85);

		// Month picker overlay + Escape
		await target.locator('button[aria-label="Choose month"]').click();
		await expect(target.locator('[role="dialog"][aria-label="Select month"]')).toBeVisible();
		await target.locator('[role="dialog"][aria-label="Select month"] button').first().click();
		await expect(target.locator("body > ol")).toContainText("month");

		// Year picker overlay + Escape
		await target.locator('button[aria-label="Choose year"]').click();
		await expect(target.locator('[role="dialog"][aria-label="Select year"]')).toBeVisible();
		await page.keyboard.press("Escape");
		await expect(target.locator('[role="dialog"][aria-label="Select year"]')).toHaveCount(0);

		if (captures && fw === "svelte") {
			await page.screenshot({ path: `${captures}/calendar-light-svelte.png` });
		}

		// Range case
		await page.selectOption("#scenario", "range");
		await waitReady();
		[, target] = getPanes();
		await expect(target.locator('.dates-cal [data-slot="range-calendar"]')).toBeVisible();
		await target.locator(ENABLED_DAY_SEL, { hasText: /^\s*10\s*$/ }).first().click();
		await target.locator(ENABLED_DAY_SEL, { hasText: /^\s*14\s*$/ }).first().click();
		await expect(target.locator("body > ol")).toContainText("range");

		// Disabled weekends case
		await page.selectOption("#scenario", "disabled");
		await waitReady();
		[, target] = getPanes();
		const disabledCount = await target.locator(DISABLED_DAY_SEL).count();
		expect(disabledCount).toBeGreaterThanOrEqual(8);

		// 2. Date Picker (default + clearable + disabled + invalid)
		await page.goto(`${baseUrl}?demo=date-picker`);
		await page.selectOption("#framework", fw);
		await waitReady();
		[source, target] = getPanes();

		await expect(target.locator('.dates-dp [data-slot="input"]')).toBeVisible();
		await target.locator(".dates-dp-input").click();
		await expect(target.locator('.dates-dp-panel[data-slot="popover-content"]')).toBeVisible();
		await expect(target.locator('.dates-dp-panel [data-slot="calendar"]')).toBeVisible();
		await expect(target.locator("body > ol")).toContainText("open");
		if (captures && fw === "svelte") {
			await page.waitForTimeout(250);
			await page.screenshot({ path: `${captures}/date-picker-open-svelte.png` });
		}
		await target.locator(`.dates-dp-panel ${ENABLED_DAY_SEL}`, { hasText: /^\s*18\s*$/ }).first().click();
		await expect(target.locator('.dates-dp-panel[data-open="true"]')).toHaveCount(0);
		await expect(target.locator('input[type="hidden"][name="due-date"]')).toHaveValue(/-18$/);
		await expect(target.locator("body > ol")).toContainText("change");

		// Original pane also opens and selects
		await source.locator("input:not(.sr-only)").click();
		await expect(source.locator('[role="dialog"]')).toBeVisible();

		// Clearable case
		await page.selectOption("#scenario", "clearable");
		await waitReady();
		[, target] = getPanes();
		await target.locator('button[aria-label="Clear selected date"]').click();
		await expect(target.locator(".dates-dp-input")).toHaveValue("");
		await expect(target.locator("body > ol")).toContainText("change");

		// Disabled case
		await page.selectOption("#scenario", "disabled");
		await waitReady();
		[, target] = getPanes();
		await expect(target.locator(".dates-dp-input")).toBeDisabled();

		// Invalid case
		await page.selectOption("#scenario", "invalid");
		await waitReady();
		[, target] = getPanes();
		await expect(target.locator(".dates-dp-input")).toHaveAttribute("aria-invalid", "true");

		// 3. Week Calendar (default + expanded + monday)
		await page.goto(`${baseUrl}?demo=week-calendar`);
		await page.selectOption("#framework", fw);
		await waitReady();
		[source, target] = getPanes();

		await expect(target.locator(".dates-wc")).toHaveAttribute("data-expanded", "false");
		await target.locator('button[aria-label="Next week"]').click();
		await expect(target.locator('button[aria-label="Jump to today"]')).toBeVisible();
		await target.locator('button[aria-label="Jump to today"]').click();
		await expect(target.locator('button[aria-label="Jump to today"]')).toHaveCount(0);

		// Toggle expand via grabber handle keyboard Enter -> mounts official Valar Calendar
		await target.locator(".dates-wc-handle").focus();
		await page.keyboard.press("Enter");
		await expect(target.locator(".dates-wc")).toHaveAttribute("data-expanded", "true");
		await expect(target.locator('.dates-wc-month [data-slot="calendar"]')).toBeVisible();
		await expect(target.locator("body > ol")).toContainText("expanded");
		if (captures && fw === "svelte") {
			await page.screenshot({ path: `${captures}/week-calendar-expanded-svelte.png` });
		}

		// Original week-calendar expand via handle Enter
		await source.locator('button[aria-label="Expand to month view"]').focus();
		await page.keyboard.press("Enter");
		await expect(source.locator('[data-slot="week-calendar"]')).toHaveAttribute("data-expanded", "true");

		// 4. Timezone (default + 24h + offset + invalid + reactive reduced motion + sr-only live text)
		await page.goto(`${baseUrl}?demo=timezone`);
		await page.selectOption("#framework", fw);
		await waitReady();
		[source, target] = getPanes();

		await expect(source.locator("time")).toBeVisible();
		await expect(target.locator("time")).toBeVisible();
		await expect(target.locator("time .dates-lab-sr")).toContainText(/\d+:\d{2}:\d{2}/);
		await expect(target.locator('.dates-tz-controls [data-slot="button"]').first()).toBeVisible();
		await target.locator(".dates-tz-chip", { hasText: "Tokyo" }).click();
		await expect(target.locator("body > ol")).toContainText("tokyo");
		await expect(target.locator("time")).toHaveAttribute("title", /Asia\/Tokyo/);

		// Reactive reduced motion disables RollingDigit cells immediately
		await page.check("#reduce");
		await expect(target.locator(".dates-tz-digit")).toHaveCount(0);
		await page.uncheck("#reduce");
		await expect(target.locator(".dates-tz-digit").first()).toBeVisible();

		if (captures && fw === "svelte") {
			await page.waitForTimeout(250);
			await page.screenshot({ path: `${captures}/timezone-light-svelte.png` });
		}

		// Dark + compact + reduce check on timezone
		if (captures && fw === "react") {
			await page.click("#theme");
			await page.check("#compact");
			await page.check("#reduce");
			await waitReady();
			await page.screenshot({ path: `${captures}/timezone-dark-compact-react.png` });
		}

		// Invalid timezone case
		await page.goto(`${baseUrl}?demo=timezone`);
		await page.selectOption("#framework", fw);
		await page.selectOption("#scenario", "invalid");
		await waitReady();
		[source, target] = getPanes();
		await expect(source.locator("output")).toContainText("Mars/Olympus");
		await expect(target.locator("output")).toContainText("Mars/Olympus");
		await expect(target.locator("body > ol")).toContainText("error");

		// Dark + compact + reduce on calendar for Vue
		if (captures && fw === "vue") {
			await page.goto(`${baseUrl}?demo=calendar`);
			await page.selectOption("#framework", "vue");
			await page.click("#theme");
			await page.check("#compact");
			await page.check("#reduce");
			await waitReady();
			await page.screenshot({ path: `${captures}/calendar-dark-compact-vue.png` });
		}
		void DAY_SEL;

		expect(errors).toEqual([]);
		await page.close();
		console.log(`Framework ${fw} passed all ${slugs.length} components.`);
	}
} finally {
	await browser.close();
}
console.log("All dates group checks passed!");
