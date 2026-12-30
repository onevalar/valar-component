import { z } from "zod";

/**
 * Global token write-back into `src/lib/registry/styles/valar/tokens.json`.
 * The file holds only values that differ from the upstream base theme. `themes.ts` merges it
 * into `BASE_THEMES` at build time, so `registry/colors/<base>.json` (what `init` installs) and
 * the docs previews pick it up. Only Theme Studio writes this file; component pages are
 * read-only for global tokens.
 *
 * Keep this module free of `themes.ts` imports: the Vite config imports it, and anything it
 * imports becomes a config dependency that restarts the dev server when it changes.
 */
export const TOKEN_OVERRIDE_PATH = "src/lib/registry/styles/valar/tokens.json";

export const BASE_THEME_NAMES = [
	"neutral",
	"stone",
	"zinc",
	"mauve",
	"olive",
	"mist",
	"taupe",
] as const;

export const COLOR_TOKENS = [
	"background",
	"foreground",
	"card",
	"card-foreground",
	"popover",
	"popover-foreground",
	"primary",
	"primary-foreground",
	"secondary",
	"secondary-foreground",
	"muted",
	"muted-foreground",
	"accent",
	"accent-foreground",
	"destructive",
	"destructive-foreground",
	"info",
	"info-foreground",
	"success",
	"success-foreground",
	"warning",
	"warning-foreground",
	"blue",
	"teal",
	"green",
	"yellow",
	"orange",
	"red",
	"indigo",
	"pink",
	"slate",
	"border",
	"input",
	"ring",
	"chart-1",
	"chart-2",
	"chart-3",
	"chart-4",
	"chart-5",
	"sidebar",
	"sidebar-foreground",
	"sidebar-primary",
	"sidebar-primary-foreground",
	"sidebar-accent",
	"sidebar-accent-foreground",
	"sidebar-border",
	"sidebar-ring",
] as const;
export type ColorToken = (typeof COLOR_TOKENS)[number];

/**
 * Extended semantic and Linear chromatic palette defaults applied across all base themes
 * (derived from Linear's live LCH theme engine and 9-swatch label/status palette).
 */
export const VALAR_COLOR_DEFAULTS = {
	light: {
		"destructive-foreground": "oklch(1 0 0)",
		info: "oklch(0.638 0.11 209.821)",
		"info-foreground": "oklch(1 0 0)",
		success: "oklch(0.637 0.175 146.777)",
		"success-foreground": "oklch(1 0 0)",
		warning: "oklch(0.825 0.169 89.963)",
		"warning-foreground": "oklch(0.218 0.003 282)",
		blue: "oklch(0.57 0.191 255.5)",
		teal: "oklch(0.713 0.118 213.034)",
		green: "oklch(0.703 0.127 158.894)",
		yellow: "oklch(0.825 0.169 89.963)",
		orange: "oklch(0.719 0.176 42.054)",
		red: "oklch(0.653 0.183 23.679)",
		indigo: "oklch(0.567 0.159 275.206)",
		pink: "oklch(0.872 0.055 28.07)",
		slate: "oklch(0.708 0.029 255.136)",
	},
	dark: {
		"destructive-foreground": "oklch(1 0 0)",
		info: "oklch(0.713 0.118 213.034)",
		"info-foreground": "oklch(0.182 0.004 272)",
		success: "oklch(0.705 0.176 146.508)",
		"success-foreground": "oklch(0.182 0.004 272)",
		warning: "oklch(0.85 0.146 90.493)",
		"warning-foreground": "oklch(0.182 0.004 272)",
		blue: "oklch(0.628 0.202 257.401)",
		teal: "oklch(0.713 0.118 213.034)",
		green: "oklch(0.703 0.127 158.894)",
		yellow: "oklch(0.85 0.146 90.493)",
		orange: "oklch(0.76 0.142 59.51)",
		red: "oklch(0.655 0.201 23.348)",
		indigo: "oklch(0.607 0.141 276.281)",
		pink: "oklch(0.872 0.055 28.07)",
		slate: "oklch(0.708 0.029 255.136)",
	},
} as const;

/** Tailwind's default type scale. Overrides land in `@theme inline` as `--text-*`. */
export const TYPE_SCALE_DEFAULTS = {
	"text-xs": "0.75rem",
	"text-sm": "0.875rem",
	"text-base": "1rem",
	"text-lg": "1.125rem",
	"text-xl": "1.25rem",
} as const;
export type TypeToken = keyof typeof TYPE_SCALE_DEFAULTS;
export const TYPE_TOKENS = Object.keys(TYPE_SCALE_DEFAULTS) as TypeToken[];

/**
 * Motion and border-width tokens (mode-independent, stored with `radius` in `light`). They are
 * Valar additions, not upstream theme values: `themes.ts` adds these defaults to every base
 * theme, and `@valar/svelte-cli/tailwind.css` maps them to `duration-*`, `ease-*` and `border`.
 * Defaults equal the literals the upstream styles used, so nothing changes until edited.
 */
export const MOTION_DURATION_DEFAULTS = {
	"motion-duration-fast": "100ms",
	"motion-duration-normal": "200ms",
	"motion-duration-slow": "300ms",
	"motion-duration-interaction": "150ms",
} as const;
export const MOTION_EASE_DEFAULTS = {
	"motion-ease-enter": "cubic-bezier(0.22, 1, 0.36, 1)",
	"motion-ease-exit": "cubic-bezier(0.7, 0, 0.84, 0)",
	"motion-ease-standard": "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;
export const VALAR_TOKEN_DEFAULTS = {
	...MOTION_DURATION_DEFAULTS,
	...MOTION_EASE_DEFAULTS,
	"border-width": "1px",
} as const;
export type DurationToken = keyof typeof MOTION_DURATION_DEFAULTS;
export type EaseToken = keyof typeof MOTION_EASE_DEFAULTS;
export const DURATION_TOKENS = Object.keys(MOTION_DURATION_DEFAULTS) as DurationToken[];
export const EASE_TOKENS = Object.keys(MOTION_EASE_DEFAULTS) as EaseToken[];

/** Optional editor defaults. Omit these from registry output until a user changes them. */
export const FONT_STACKS = [
	'"Inter Variable", -apple-system, BlinkMacSystemFont, sans-serif',
	'"Geist Variable", system-ui, sans-serif',
	"system-ui, sans-serif",
	'"Geist Mono Variable", monospace',
] as const;
export const STUDIO_DEFAULTS = {
	spacing: "0.25rem",
	"control-height": "32px",
	"icon-size": "16px",
	"font-sans": FONT_STACKS[0],
	"shadow-blur": "6px",
	"shadow-opacity": "4%",
	"surface-blur": "0px",
	"surface-opacity": "100%",
	"scrollbar-size": "10px",
	"scrollbar-opacity": "100%",
} as const;

const bounded = (unit: "px" | "%", min: number, max: number) =>
	z
		.string()
		.regex(unit === "px" ? /^\d+px$/ : /^\d+%$/)
		.refine((value) => Number.parseInt(value) >= min && Number.parseInt(value) <= max);
const studioShape = {
	spacing: z.enum(["0.1875rem", "0.21875rem", "0.25rem", "0.28125rem", "0.3125rem"]),
	"control-height": bounded("px", 28, 48),
	"icon-size": bounded("px", 12, 22),
	"font-sans": z.enum(FONT_STACKS),
	"shadow-blur": bounded("px", 0, 48),
	"shadow-opacity": bounded("%", 0, 40),
	"surface-blur": bounded("px", 0, 32),
	"surface-opacity": bounded("%", 50, 100),
	"scrollbar-size": bounded("px", 6, 18),
	"scrollbar-opacity": bounded("%", 20, 100),
} satisfies Record<keyof typeof STUDIO_DEFAULTS, z.ZodType>;

const ms = z
	.string()
	.regex(/^\d+ms$/, "只接受整数毫秒，如 200ms")
	.refine((value) => Number.parseInt(value) <= 2000, "最长 2000ms");
const NUMBER = String.raw`-?\d*\.?\d+`;
const ease = z
	.string()
	.max(80)
	.regex(
		new RegExp(
			String.raw`^(?:linear|cubic-bezier\(\s*${NUMBER}\s*,\s*${NUMBER}\s*,\s*${NUMBER}\s*,\s*${NUMBER}\s*\))$`
		),
		"只接受 linear 或 cubic-bezier(x1, y1, x2, y2)"
	)
	.refine((value) => {
		if (value === "linear") return true;
		const points = value.slice(13, -1).split(",").map(Number);
		return [points[0], points[2]].every((n) => n >= 0 && n <= 1);
	});
const px = z
	.string()
	.regex(/^\d+(?:\.5)?px$/)
	.refine((value) => Number.parseFloat(value) <= 4, "范围 0–4px");

const OKLCH = /^oklch\(\s*\d*\.?\d+%?\s+\d*\.?\d+\s+\d*\.?\d+(?:\s*\/\s*\d*\.?\d+%?)?\s*\)$/;
const rem = (min: number, max: number) =>
	z
		.string()
		.regex(/^\d*\.?\d+rem$/)
		.refine((value) => {
			const n = Number.parseFloat(value);
			return n >= min && n <= max;
		}, `范围 ${min}–${max}rem`);
const color = z
	.string()
	.max(60)
	.regex(OKLCH, "只接受 oklch() 颜色")
	.refine((value) => {
		const parsed = parseOklch(value);
		if (!parsed || parsed.l > 1 || parsed.c > 1 || parsed.h > 360) return false;
		return !parsed.alpha || parseFloat(parsed.alpha) <= (parsed.alpha.endsWith("%") ? 100 : 1);
	});

const colorShape = Object.fromEntries(
	COLOR_TOKENS.map((token) => [token, color.optional()])
) as Record<ColorToken, z.ZodOptional<typeof color>>;
export const tokenOverrideSchema = z
	.object({
		light: z
			.object({
				...colorShape,
				...z.object(studioShape).partial().shape,
				radius: rem(0, 2).optional(),
				...Object.fromEntries(DURATION_TOKENS.map((token) => [token, ms.optional()])),
				...Object.fromEntries(EASE_TOKENS.map((token) => [token, ease.optional()])),
				"border-width": px.optional(),
			})
			.strict()
			.optional(),
		dark: z.object(colorShape).strict().optional(),
		theme: z
			.object(
				Object.fromEntries(TYPE_TOKENS.map((token) => [token, rem(0.5, 3).optional()])) as Record<
					TypeToken,
					z.ZodOptional<ReturnType<typeof rem>>
				>
			)
			.strict()
			.optional(),
	})
	.strict();
export type TokenOverride = z.infer<typeof tokenOverrideSchema>;

export const tokenOverrideFileSchema = z.partialRecord(
	z.enum(BASE_THEME_NAMES),
	tokenOverrideSchema
);
export type TokenOverrideFile = z.infer<typeof tokenOverrideFileSchema>;

/** Theme Studio sends the complete override set for one base theme; it replaces the old one. */
export const tokenOverridePayloadSchema = z
	.object({
		base: z.enum(BASE_THEME_NAMES),
		override: tokenOverrideSchema,
		expected: tokenOverrideSchema.optional(),
	})
	.strict();

/** Drops empty sections so the file only lists real changes, then writes keys in a stable order. */
export function serializeTokenOverrides(file: TokenOverrideFile): string {
	const out: Record<string, Record<string, Record<string, string>>> = {};
	for (const base of BASE_THEME_NAMES) {
		const entry = file[base];
		if (!entry) continue;
		const sections: Record<string, Record<string, string>> = {};
		for (const section of ["light", "dark", "theme"] as const) {
			const values = entry[section] as Record<string, string> | undefined;
			if (values && Object.keys(values).length) {
				sections[section] = Object.fromEntries(
					Object.entries(values).sort(([a], [b]) => a.localeCompare(b))
				);
			}
		}
		if (Object.keys(sections).length) out[base] = sections;
	}
	return JSON.stringify(out, null, "\t") + "\n";
}

type CssVars = {
	light?: Record<string, string>;
	dark?: Record<string, string>;
	theme?: Record<string, string>;
};

/** Returns `base` with the override applied on top. Unknown bases are returned unchanged. */
export function applyTokenOverride<T extends { cssVars?: CssVars }>(
	theme: T,
	override: TokenOverride | undefined
): T {
	if (!override) return theme;
	const cssVars = theme.cssVars ?? {};
	return {
		...theme,
		cssVars: {
			...cssVars,
			light: { ...cssVars.light, ...override.light },
			dark: { ...cssVars.dark, ...override.dark },
			...(override.theme && Object.keys(override.theme).length
				? { theme: { ...cssVars.theme, ...override.theme } }
				: {}),
		},
	};
}

/** One set of selectors for the canvas, CSS export, registry init and generated stylesheets. */
export function globalTokenRules(
	override: TokenOverride = {},
	{
		lightSelector = ":root",
		darkSelector = ".dark",
		includeVariables = true,
		bindAllColors = false,
	} = {}
): Record<string, string> {
	const lightEntries = Object.entries(override.light ?? {});
	const darkEntries = Object.entries(override.dark ?? {});
	const themeEntries = Object.entries(override.theme ?? {});
	const rules: Record<string, string> = {};
	function emit(selector: string, declarations: string) {
		if (declarations) rules[selector] = [rules[selector], declarations].filter(Boolean).join(" ");
	}

	const bridgeVars = (vars: Record<string, string>) => {
		// Blocks have their own sampled defaults. Aliases let explicit theme choices win
		// over these local values without changing a single unedited surface.
		const extra = Object.keys(vars).map((key) => "--valar-theme-" + key + ": var(--" + key + ");");
		if ("primary" in vars) {
			extra.push(
				"--valar-button-primary: var(--primary);",
				"--valar-button-primary-hover: color-mix(in oklch, var(--primary), black 10%);",
				"--valar-accent-fill: var(--primary);"
			);
		}
		if ("primary-foreground" in vars) {
			extra.push(
				"--valar-button-primary-ink: var(--primary-foreground);",
				"--valar-accent-ink: var(--primary-foreground);"
			);
		}
		if ("secondary" in vars) extra.push("--valar-button-secondary: var(--secondary);");
		if ("secondary-foreground" in vars)
			extra.push("--valar-button-ink: var(--secondary-foreground);");
		if ("input" in vars)
			extra.push(
				"--valar-input-border: var(--input);",
				"--settings-control-shadow: inset 0 0 0 var(--border-width, 1px) var(--input);"
			);
		if ("popover-foreground" in vars)
			extra.push("--valar-overlay-foreground: var(--popover-foreground);");
		if ("accent" in vars)
			extra.push(
				"--settings-control-hover: var(--accent);",
				"--settings-menu-highlight: var(--accent);"
			);
		if ("destructive" in vars) extra.push("--valar-button-danger: var(--destructive);");
		if ("destructive-foreground" in vars) {
			extra.push("--valar-button-danger-ink: var(--destructive-foreground);");
		}
		if ("ring" in vars) {
			extra.push(
				"--valar-button-focus: var(--ring);",
				"--valar-focus-ring: var(--ring);",
				"--settings-focus: var(--ring);",
				"--valar-input-focus: var(--ring);",
				"--valar-textarea-focus-base: var(--ring);"
			);
		}
		if ("card" in vars)
			extra.push("--valar-card-bg: var(--card);", "--valar-settings-card-surface: var(--card);");
		if ("popover" in vars)
			extra.push("--valar-popover-bg: var(--popover);", "--settings-menu: var(--popover);");
		return extra;
	};

	const bind = (selector: string, entries: [string, string][], extra: string[] = []) => {
		const decls = includeVariables ? entries.map(([token, value]) => `--${token}: ${value};`) : [];
		emit(selector, [...decls, ...extra].join(" "));
	};

	const colors = new Set<string>(COLOR_TOKENS);
	const shared = lightEntries.filter(([key]) => !colors.has(key));
	const lightColors = lightEntries.filter(([key]) => colors.has(key));
	const aliases = (entries: [string, string][]) =>
		bridgeVars(Object.fromEntries(bindAllColors ? COLOR_TOKENS.map((key) => [key, ""]) : entries));
	bind(lightSelector, [...shared, ...themeEntries]);
	bind(`${lightSelector}:not(.dark)`, lightColors, aliases(lightColors));
	bind(darkSelector, darkEntries, aliases(darkEntries));

	// Some Valar controls use fixed geometry or surface fallbacks. Bridge only explicit
	// choices, so leaving a token alone preserves the library's original per-state styles.
	const changed = new Set(shared.concat(themeEntries).map(([key]) => key));
	const rule = (selector: string, css: string) => emit(`${lightSelector} :is(${selector})`, css);
	const fields = '[data-slot="input"], [data-slot="textarea"], [data-slot="select-trigger"]';
	const overlays =
		'[data-slot="popover-content"], [data-slot="dropdown-menu-content"], [data-slot="select-content"], [data-slot="tooltip-content"], [data-slot="dialog-content"]';
	if (changed.has("font-sans")) rule("body", "font-family: var(--font-sans);");
	if (changed.has("radius")) {
		rule('[data-slot="card"]', "border-radius: var(--radius);");
		rule(overlays, "border-radius: calc(var(--radius) * 1.2);");
	}
	if (changed.has("control-height")) {
		rule(
			'[data-slot="input"], [data-slot="select-trigger"][data-size="default"], [data-shape][data-size="default"]',
			"height: var(--control-height);"
		);
		rule(
			'[data-shape][data-size="icon"]',
			"width: var(--control-height); height: var(--control-height);"
		);
	}
	if (changed.has("icon-size"))
		emit(
			lightSelector +
				' :is([data-shape], [data-slot="select-trigger"]) svg:not([data-slot=spinner])',
			"width: var(--icon-size); height: var(--icon-size);"
		);
	if (changed.has("border-width"))
		rule(fields + ', [data-slot="checkbox"], ' + overlays, "border-width: var(--border-width);");
	if (changed.has("text-sm"))
		rule(
			fields + ', [data-shape], [data-slot="button"], [data-slot="label"]',
			"font-size: var(--text-sm);"
		);
	if (changed.has("shadow-blur") || changed.has("shadow-opacity")) {
		const shadow = "0 2px var(--shadow-blur, 6px) rgb(0 0 0 / var(--shadow-opacity, 4%))";
		emit(
			lightSelector,
			`--valar-theme-card-shadow: inset 0 0 0 1px var(--border), ${shadow}; --settings-card-shadow: var(--valar-theme-card-shadow); --valar-overlay-shadow: ${shadow};`
		);
		rule(overlays, `--valar-overlay-shadow: ${shadow};`);
	}
	if (changed.has("surface-opacity") || changed.has("surface-blur")) {
		rule(
			overlays,
			"background-color: color-mix(in srgb, var(--popover) var(--surface-opacity, 100%), transparent); backdrop-filter: blur(var(--surface-blur, 0px));"
		);
	}
	if (changed.has("scrollbar-size")) {
		rule('[data-slot="scroll-area-scrollbar"][data-vertical]', "width: var(--scrollbar-size);");
		rule('[data-slot="scroll-area-scrollbar"][data-horizontal]', "height: var(--scrollbar-size);");
	}
	if (changed.has("scrollbar-opacity"))
		rule('[data-slot="scroll-area-thumb"]', "opacity: var(--scrollbar-opacity);");
	if (changed.has("motion-duration-interaction") || changed.has("motion-ease-standard"))
		rule(
			fields + ', [data-shape], [data-slot="button"], [data-slot="switch"]',
			"transition-duration: var(--motion-duration-interaction, 150ms); transition-timing-function: var(--motion-ease-standard, ease);"
		);

	return rules;
}

export function globalTokenBridgeCss(
	override: TokenOverride | undefined,
	options?: Parameters<typeof globalTokenRules>[1]
): string {
	return Object.entries(globalTokenRules(override, options))
		.map(([selector, body]) => `${selector} { ${body} }`)
		.join("\n");
}

/** Lists every token whose value differs, for the confirmation dialog. */
export function diffTokens(
	before: Record<string, string>,
	after: Record<string, string>
): { token: string; from: string; to: string }[] {
	return Object.keys(after)
		.filter((token) => after[token] !== before[token])
		.map((token) => ({ token, from: before[token] ?? "", to: after[token]! }));
}

// --- OKLCH ⇄ hex -----------------------------------------------------------------------------
// Tokens are stored in OKLCH; the color picker speaks hex. Alpha is kept separately so
// translucent tokens such as `oklch(1 0 0 / 10%)` keep their transparency after editing.

export function parseOklch(
	value: string
): { l: number; c: number; h: number; alpha?: string } | undefined {
	const match =
		/^oklch\(\s*(\d*\.?\d+)(%?)\s+(\d*\.?\d+)\s+(\d*\.?\d+)(?:\s*\/\s*(\d*\.?\d+%?))?\s*\)$/.exec(
			value.trim()
		);
	if (!match) return undefined;
	const l = Number(match[1]) / (match[2] ? 100 : 1);
	return { l, c: Number(match[3]), h: Number(match[4]), alpha: match[5] };
}

const round = (n: number, digits: number) => {
	const value = Number(n.toFixed(digits));
	return Object.is(value, -0) ? 0 : value;
};

export function oklchToHex(value: string): string | undefined {
	const parsed = parseOklch(value);
	if (!parsed) return undefined;
	const { l, c, h } = parsed;
	const a = c * Math.cos((h * Math.PI) / 180);
	const b = c * Math.sin((h * Math.PI) / 180);
	const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
	const linear = [
		4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
		-1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
		-0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
	];
	return (
		"#" +
		linear
			.map((v) => {
				const srgb = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
				return Math.round(Math.min(1, Math.max(0, srgb)) * 255)
					.toString(16)
					.padStart(2, "0");
			})
			.join("")
	);
}

/** Converts `#rrggbb` to `oklch(L C H)`, keeping `alpha` (e.g. `10%`) when given. */
export function hexToOklch(hex: string, alpha?: string): string {
	const [r, g, b] = [1, 3, 5].map((i) => {
		const v = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
		return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
	}) as [number, number, number];
	const l_ = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
	const m_ = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
	const s_ = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
	const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
	const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
	const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
	const C = Math.hypot(A, B);
	// Grays have no meaningful hue; write `0 0` like the upstream themes do.
	const achromatic = C < 0.0005;
	let H = achromatic ? 0 : (Math.atan2(B, A) * 180) / Math.PI;
	if (H < 0) H += 360;
	const format = (precision: number) => {
		const body = `${round(L, precision)} ${achromatic ? 0 : round(C, precision)} ${achromatic ? 0 : round(H, precision)}`;
		return alpha ? `oklch(${body} / ${alpha})` : `oklch(${body})`;
	};
	// Preserve the compact format when possible, without nudging low RGB channels.
	const compact = format(3);
	return oklchToHex(compact) === hex.slice(0, 7).toLowerCase() ? compact : format(6);
}
