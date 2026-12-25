import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it } from "vitest";
import { EdgeAura, EDGE_AURA_PALETTES } from "../src/lib/registry/ui/edge-aura/index.js";

let app: ReturnType<typeof mount> | undefined;

afterEach(async () => {
	if (app) await unmount(app);
	app = undefined;
	document.body.innerHTML = "";
});

describe("EdgeAura (Svelte)", () => {
	it("exposes restrained Valar palette plus all stock presets", () => {
		expect(EDGE_AURA_PALETTES.valar).toBeDefined();
		expect(EDGE_AURA_PALETTES.valar[0][0]).toBe(0);
		expect(EDGE_AURA_PALETTES.valar.at(-1)?.[0]).toBe(1);
		expect(EDGE_AURA_PALETTES.valar[0][1]).toEqual(EDGE_AURA_PALETTES.valar.at(-1)?.[1]);
		expect(EDGE_AURA_PALETTES.opal).toBeDefined();
		expect(EDGE_AURA_PALETTES.aurora).toBeDefined();
	});

	it("mounts container mode by default with aria-hidden and click-through styling", () => {
		app = mount(EdgeAura, { target: document.body });
		flushSync();

		const root = document.querySelector<HTMLElement>('[data-slot="edge-aura"]');
		const canvas = root?.querySelector("canvas");
		expect(root).not.toBeNull();
		expect(canvas).not.toBeNull();
		expect(root?.getAttribute("aria-hidden")).toBe("true");
		expect(root?.getAttribute("data-aura-mode")).toBe("container");
		expect(root?.getAttribute("data-aura-state")).toBe("idle");
		expect(root?.className).toContain("pointer-events-none");
		expect(root?.className).toContain("absolute");
	});

	it("supports viewport mode, typing state, and imperative kindle without throwing", () => {
		app = mount(EdgeAura, {
			target: document.body,
			props: { mode: "viewport", state: "typing", palette: "ocean", active: false },
		});
		flushSync();

		const root = document.querySelector<HTMLElement>('[data-slot="edge-aura"]');
		expect(root?.getAttribute("data-aura-mode")).toBe("viewport");
		expect(root?.getAttribute("data-aura-state")).toBe("typing");
		expect(root?.className).toContain("fixed");
		expect(() => (app as unknown as { kindle: (x: number, y: number) => void }).kindle(120, 80)).not.toThrow();
	});
});
