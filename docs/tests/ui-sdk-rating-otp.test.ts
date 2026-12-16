import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("$lib/components/icon-placeholder/icon-placeholder.svelte", async () => {
	return { default: () => {} };
});

import { Rating } from "../src/lib/registry/ui/rating/index.js";
import InputOtpDemo from "../src/lib/registry/examples/input-otp-demo.svelte";
import InputOtpPattern from "../src/lib/registry/examples/input-otp-pattern.svelte";
import InputOtpInvalid from "../src/lib/registry/examples/input-otp-invalid.svelte";

let app: ReturnType<typeof mount> | undefined;

afterEach(async () => {
	if (app) await unmount(app);
	app = undefined;
	document.body.innerHTML = "";
});

describe("Rating (UI SDK)", () => {
	it("renders stars, updates value on click, and supports deselect", () => {
		const onValueChange = vi.fn();
		app = mount(Rating, {
			target: document.body,
			props: { defaultValue: 0, max: 5, label: "Score", name: "score", onValueChange },
		});
		flushSync();

		const root = document.querySelector<HTMLElement>('[data-slot="rating"]');
		expect(root).not.toBeNull();
		const radios = document.querySelectorAll<HTMLButtonElement>('[data-slot="rating-radio"]');
		expect(radios).toHaveLength(5);

		radios[2].click();
		flushSync();
		expect(onValueChange).toHaveBeenLastCalledWith(3);

		// Clicking the active star again clears the rating (deselectable)
		radios[2].click();
		flushSync();
		expect(onValueChange).toHaveBeenLastCalledWith(0);
	});

	it("blocks changes when disabled", () => {
		const onValueChange = vi.fn();
		app = mount(Rating, {
			target: document.body,
			props: { value: 4, max: 5, disabled: true, onValueChange },
		});
		flushSync();

		const radios = document.querySelectorAll<HTMLButtonElement>('[data-slot="rating-radio"]');
		radios[0]?.click();
		flushSync();
		expect(onValueChange).not.toHaveBeenCalled();
	});

	it("blocks changes when readOnly", () => {
		const onValueChange = vi.fn();
		app = mount(Rating, {
			target: document.body,
			props: { value: 4, max: 5, readOnly: true, onValueChange },
		});
		flushSync();

		const root = document.querySelector<HTMLElement>('[data-slot="rating"]');
		expect(root?.getAttribute("data-readonly")).not.toBeNull();
		const radios = document.querySelectorAll<HTMLButtonElement>('[data-slot="rating-radio"]');
		radios[0]?.click();
		flushSync();
		expect(onValueChange).not.toHaveBeenCalled();
	});
});

describe("InputOTP (UI SDK)", () => {
	it("renders 6 slots with initial controlled value", () => {
		app = mount(InputOtpDemo, { target: document.body });
		flushSync();

		const slots = document.querySelectorAll<HTMLElement>('[data-slot="input-otp-slot"]');
		expect(slots).toHaveLength(6);
		expect(Array.from(slots).map((s) => s.textContent?.trim()).join("")).toBe("123456");
	});

	it("accepts digits-only pattern and rejects non-digits", () => {
		app = mount(InputOtpPattern, { target: document.body });
		flushSync();

		const input = document.querySelector<HTMLInputElement>('input[data-slot="otp-input-control"]');
		expect(input).not.toBeNull();
		input!.focus();
		input!.value = "123";
		input!.dispatchEvent(new Event("input", { bubbles: true }));
		flushSync();

		const slots = document.querySelectorAll<HTMLElement>('[data-slot="input-otp-slot"]');
		expect(Array.from(slots).map((s) => s.textContent?.trim()).join("")).toBe("123");

		// Non-digit characters are rejected while keeping valid digits intact
		input!.value = "123a";
		input!.dispatchEvent(new Event("input", { bubbles: true }));
		flushSync();
		expect(Array.from(slots).map((s) => s.textContent?.trim()).join("")).toBe("123");
	});

	it("preserves aria-invalid and grouped separators", () => {
		app = mount(InputOtpInvalid, { target: document.body });
		flushSync();

		const groups = document.querySelectorAll('[data-slot="input-otp-group"]');
		const separators = document.querySelectorAll('[data-slot="input-otp-separator"]');
		const invalidSlots = document.querySelectorAll('[data-slot="input-otp-slot"][aria-invalid]');
		expect(groups).toHaveLength(3);
		expect(separators).toHaveLength(2);
		expect(invalidSlots).toHaveLength(6);
	});
});
