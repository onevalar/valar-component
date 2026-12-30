import { z } from "zod";
import { changes, createParameters, type ParameterState } from "./parameter-engine.js";
import { MOTION_DURATION_DEFAULTS } from "./token-overrides.js";

/**
 * Shared pieces of the full-screen component editors (Button, Dialog, …). Each component
 * supplies a `TunerSpec`: its parameters, how to read the library's current values, how to
 * preview a draft with CSS, and which classes "写回组件库" writes. Global tokens (colors,
 * `--radius`, type scale, motion tiers) stay read-only here; components only pick levels.
 */

// Most likely first: when the theme radius is 0 several levels compute equal.
export const RADIUS_LEVELS = ["lg", "md", "xl", "sm", "2xl", "3xl", "4xl", "full", "none"] as const;
export type RadiusLevel = (typeof RADIUS_LEVELS)[number];
export const RADIUS_LABELS: Record<RadiusLevel, string> = {
	none: "none · 直角",
	sm: "sm · 0.6 × 基数",
	md: "md · 0.8 × 基数",
	lg: "lg · 1 × 基数",
	xl: "xl · 1.4 × 基数",
	"2xl": "2xl · 1.8 × 基数",
	"3xl": "3xl · 2.2 × 基数",
	"4xl": "4xl · 2.6 × 基数",
	full: "full · 胶囊",
};
export function radiusCss(level: RadiusLevel): string {
	return level === "none"
		? "0"
		: level === "full"
			? "calc(infinity * 1px)"
			: `var(--radius-${level})`;
}

/** Tailwind spacing scale step for a pixel value (4px = 1). */
export const spacing = (px: number) => String(px / 4);

/** Pixel radius of each level at the default 0.625rem base, used to read flattened `rounded-[Npx]` values back. */
const RADIUS_LEVEL_PX: Partial<Record<RadiusLevel, number>> = {
	none: 0,
	sm: 6,
	md: 8,
	lg: 10,
	xl: 14,
	"2xl": 18,
	"3xl": 22,
	"4xl": 26,
};
export function radiusLevelFromPx(px: number): RadiusLevel | undefined {
	return RADIUS_LEVELS.find((level) => RADIUS_LEVEL_PX[level] === px);
}

/** A value that matches no level (e.g. rhea's capped 4xl radius) reads as the style's own; never written back. */
export const STYLE_VALUE = "style";
/** Radius choices of a component editor: the style's own value or one of the levels. */
export const RADIUS_CHOICES = [STYLE_VALUE, ...RADIUS_LEVELS] as const;

/** Global motion tiers a component may pick; their durations are edited on /themes. */
export const MOTION_TIERS = ["fast", "normal", "slow"] as const;
export type MotionTier = (typeof MOTION_TIERS)[number];
export const MOTION_TIER_LABELS: Record<MotionTier, string> = {
	fast: "快（全局 token）",
	normal: "中（全局 token）",
	slow: "慢（全局 token）",
};
/** Duration of a global motion tier, falling back to its default when the token is missing. */
export const tierVar = (tier: MotionTier) =>
	`var(--motion-duration-${tier}, ${MOTION_DURATION_DEFAULTS[`motion-duration-${tier}`]})`;

/** Enter and exit scale levels (`zoom-in-*`, `zoom-out-*`). */
export const ZOOM_LEVELS = ["90", "95", "100"] as const;

/** Slide distance on open, in px (tw-animate spacing steps of 4px), for side-anchored panels. */
export const SLIDE_DISTANCES = ["0", "4", "8", "12", "16"] as const;
export type SlideDistance = (typeof SLIDE_DISTANCES)[number];
export const SLIDE_OPTIONS = SLIDE_DISTANCES.map((value) => ({
	value,
	label: value === "0" ? "0 · 不滑动" : `${value}px`,
}));
/** The panel slides in from the trigger: opening below it starts slightly above, and so on. */
const SLIDE_FROM = { bottom: "top", top: "bottom", left: "right", right: "left" } as const;

/** Reads the slide distance from a flattened class string (bottom side; all sides match). */
export const readSlide = (classes: string) =>
	String(
		Number(/data-\[side=bottom\]:slide-in-from-top-(\d+)/.exec(classes)?.[1] ?? 0) * 4
	) as SlideDistance;

/** Write-back classes for every side. */
export const slideClasses = (distance: SlideDistance) =>
	Object.entries(SLIDE_FROM).map(
		([side, from]) => `data-[side=${side}]:slide-in-from-${from}-${spacing(Number(distance))}`
	);

/** Live preview rules on tw-animate's enter variables; `select` must accept a `[data-side]` suffix. */
export function slideCss(select: (suffix: string) => string, distance: SlideDistance): string[] {
	const px = `calc(${spacing(Number(distance))} * var(--spacing))`;
	return [
		`${select('[data-side="bottom"]')} { --tw-enter-translate-y: calc(${px} * -1); }`,
		`${select('[data-side="top"]')} { --tw-enter-translate-y: ${px}; }`,
		`${select('[data-side="left"]')} { --tw-enter-translate-x: ${px}; }`,
		`${select('[data-side="right"]')} { --tw-enter-translate-x: calc(${px} * -1); }`,
	];
}

/** First capture group of `pattern` matched as a whole utility in a flattened class string. */
export const sourceWord = (pattern: string, source: string) =>
	new RegExp(`(?<![\\w:/-])${pattern}(?![\\w-])`).exec(source)?.[1];

export type TunerParameter = {
	/** The ungrouped fields are the everyday controls. More detail lives in disclosures. */
	section?: string;
	sectionEn?: string;
	en?: string;
	note?: string;
	noteEn?: string;
	when?: readonly [key: string, ...values: string[]];
	/** A tighter range for a dependent field. The UI and version importer use this same rule. */
	bounds?: (values: TunerValues) => { min?: number; max?: number };
} & (
	| { kind: "number"; key: string; label: string; min: number; max: number; step?: number }
	| {
			kind: "select";
			key: string;
			label: string;
			options: readonly { value: string; label: string; en?: string; swatch?: string }[];
	  }
);

export type TunerValues = Record<string, string | number>;

/** Validated geometry and presentation for one independently mounted editor canvas. */
export type PreviewTheme = { dark: boolean; tokens?: readonly { name: string; value: string }[] };
export type TunerCanvasState<V extends TunerValues = TunerValues> = PreviewTheme & {
	overrides: Partial<V>;
	style: string;
	dark: boolean;
	requestClose(): void;
};

export type TunerSpec<V extends TunerValues = TunerValues, C = unknown> = {
	/** Registry name, e.g. `button`. */
	component: string;
	/** Display name used in every accessible label, e.g. `Button`. */
	title: string;
	/** One line under the editor title. */
	description: string;
	storageKey: string;
	/** Component parameter group title. */
	group: string;
	parameters: readonly TunerParameter[];
	/** Fill fields introduced since a v2 backup was created. Never add them to a patch. */
	extensionDefaults?: TunerValues;
	valuesSchema: z.ZodType<V>;
	/** Global tokens shown read-only in the editor: [CSS variable, label]. */
	tokens: readonly (readonly [string, string])[];
	/**
	 * The library's current values for this style. `probe` holds unmodified instances
	 * rendered by the component's `probe` snippet and a `[data-probe-radius]` swatch.
	 * `context` carries style facts the write-back needs but the user does not edit.
	 */
	readBaseline(probe: HTMLElement, style: string): Promise<{ values: V; context: C }>;
	/** Live preview inside `scope`; must mirror exactly what `overrideClasses` writes. */
	previewCss(scope: string, overrides: Partial<V>, context: C): string;
	/** Classes for `styles/valar/style-<style>.css`, keyed by `cn-*` class. */
	overrideClasses(overrides: Partial<V>, context: C): Record<string, string>;
	/** Optional CSS that shows the selected saved version on the rest of the docs page. */
	pageCss?(overrides: Partial<V>, context: C): string;
};

/** Props-only components provide a copyable use site, never a stylesheet write target. */
export type PlaygroundSpec<V extends TunerValues = TunerValues, C = unknown> =
	| (TunerSpec<V, C> & { usage?: never })
	| (Omit<TunerSpec<V, C>, "overrideClasses"> & {
			usage: (values: V, theme?: PreviewTheme) => string;
			overrideClasses?: never;
	  });

export function versionSchemas<V extends TunerValues>(
	component: string,
	values: z.ZodType<V>,
	extensionDefaults?: TunerValues
) {
	// Backups must not smuggle global tokens or unrelated fields into a component draft.
	const object = (
		values as unknown as z.ZodObject<Record<string, z.ZodType<TunerValues[string]>>>
	).strict();
	const version = z
		.object({
			format: z.literal(2),
			component: z.literal(component),
			id: z.string().uuid(),
			name: z.string().trim().min(1).max(60),
			createdAt: z.string().datetime(),
			source: z.object({ style: z.string().regex(/^style-[a-z]+$/) }).strict(),
			baseline: extensionDefaults
				? z.preprocess((raw) => {
						if (!raw || typeof raw !== "object" || Array.isArray(raw)) return raw;
						return { ...extensionDefaults, ...raw };
					}, object)
				: object,
			overrides: object.partial(),
		})
		.strict();
	return { version, versions: z.array(version).max(50) };
}
export type TunerVersion = {
	format: 2;
	component: string;
	id: string;
	name: string;
	createdAt: string;
	source: { style: string };
	baseline: TunerValues;
	overrides: Partial<TunerValues>;
};

export function changedValues<V extends TunerValues>(baseline: V, values: V): Partial<V> {
	return changes(baseline, values);
}

/** Reuse each existing component's schema, including its component-specific invariants. */
export function componentParameters<V extends TunerValues, C>(
	spec: PlaygroundSpec<V, C>,
	baseline: V,
	overrides: Partial<TunerValues> = {}
): ParameterState<TunerValues> {
	const resolved = { ...spec.extensionDefaults, ...baseline };
	const linked = spec.parameters.filter((p) => p.bounds);
	function parse(candidate: TunerValues) {
		const result: TunerValues = spec.valuesSchema.parse(candidate);
		// Resolve dependent dimensions as part of this edit, never as a second undo step.
		for (const p of linked) {
			if (p.kind !== "number") continue;
			const { min = p.min, max = p.max } = p.bounds!(result);
			result[p.key] = Math.min(max, Math.max(min, Number(result[p.key])));
		}
		return result;
	}
	return createParameters<TunerValues>(
		{
			scope: { kind: "component", component: spec.component },
			fields: spec.parameters.map((field) => ({
				...field,
				group: field.section ?? spec.component,
			})),
			baseline: resolved,
			parse,
		},
		{ ...resolved, ...overrides } as TunerValues
	);
}

/** Finds the radius level whose computed value matches `element`'s top-left radius. */
export function readRadiusLevel(element: Element, swatch: HTMLElement): RadiusLevel | undefined {
	const radius = getComputedStyle(element).borderTopLeftRadius;
	return RADIUS_LEVELS.find((level) => {
		swatch.style.borderRadius = radiusCss(level);
		return getComputedStyle(swatch).borderTopLeftRadius === radius;
	});
}
