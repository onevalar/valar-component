export const currentCase = new URLSearchParams(location.search).get("case") || "default";

export function isReducedMotion(): boolean {
	if (typeof document !== "undefined" && document.documentElement.classList.contains("reduce")) {
		return true;
	}
	if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
		return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	}
	return false;
}

function svgUri(svg: string): string {
	return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// Local inline SVG avatars so demos never make external network requests
export const AVATAR_PHOTOS = {
	lin: svgUri(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs><rect width="64" height="64" fill="url(#g1)"/><circle cx="32" cy="24" r="11" fill="#f8fafc"/><path d="M14 56c2-11 10-16 18-16s16 5 18 16" fill="#f8fafc"/></svg>`,
	),
	maya: svgUri(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#0d9488"/></linearGradient></defs><rect width="64" height="64" fill="url(#g2)"/><circle cx="32" cy="24" r="11" fill="#f8fafc"/><path d="M14 56c2-11 10-16 18-16s16 5 18 16" fill="#f8fafc"/></svg>`,
	),
	kai: svgUri(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#ea580c"/></linearGradient></defs><rect width="64" height="64" fill="url(#g3)"/><circle cx="32" cy="24" r="11" fill="#f8fafc"/><path d="M14 56c2-11 10-16 18-16s16 5 18 16" fill="#f8fafc"/></svg>`,
	),
	broken: "data:image/png;base64,AAAA",
} as const;

export const FAVICON_SITES = [
	{
		id: "linear",
		website: "https://linear.app/features",
		label: "Linear",
		faviconUrl: svgUri(
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#5e6ad2"/><path d="M8 18l6 6M9 13l10 10M13 9l10 10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
		),
	},
	{
		id: "vercel",
		website: "www.vercel.com",
		label: "Vercel",
		faviconUrl: svgUri(
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="16" fill="#111"/><path d="M16 8l9 15H7z" fill="#fff"/></svg>`,
		),
	},
	{
		id: "github",
		website: "github.com/onevalar",
		label: "GitHub",
		faviconUrl: svgUri(
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#24292f"/><circle cx="16" cy="15" r="6" fill="#fff"/><path d="M10 24c1.5-3 4-4.5 6-4.5s4.5 1.5 6 4.5" fill="#fff"/></svg>`,
		),
	},
] as const;

export const BROKEN_FAVICON_URL = "data:image/png;base64,AAAA";

// Shared pure helpers matching Iconiq contracts

const WHITESPACE_REGEX = /\s+/g;
const FALLBACK_SPLIT_REGEX = /[\s_-]+/;
const NON_ALPHANUMERIC_REGEX = /[^\p{L}\p{N}]+/gu;

export function getAvatarInitials(fallback?: string, name?: string, alt?: string): string {
	const normalize = (v?: string) => v?.trim().replace(WHITESPACE_REGEX, " ") ?? "";
	const normalized = [fallback, name, alt].map(normalize).find(Boolean);
	if (!normalized) return "?";
	const words = normalized
		.split(FALLBACK_SPLIT_REGEX)
		.map((w) => w.replace(NON_ALPHANUMERIC_REGEX, ""))
		.filter(Boolean);
	if (words.length >= 2) {
		return `${Array.from(words[0])[0] ?? ""}${Array.from(words[1])[0] ?? ""}`.toUpperCase();
	}
	const compact = Array.from(words[0] ?? normalized.replace(WHITESPACE_REGEX, ""))
		.slice(0, 2)
		.join("");
	return compact.toUpperCase() || "?";
}

export const SCALLOP_PATH =
	"M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816z";

export const SCALLOP_MASK_URL = `url("data:image/svg+xml,${encodeURIComponent(
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22"><path fill="white" d="${SCALLOP_PATH}"/></svg>`,
)}")`;

export type VerifiedBadgeSize = "sm" | "md" | "lg";
export type VerifiedBadgeTone = "brand" | "gold" | "neutral";
export type VerifiedBadgeVariant = "shimmer" | "static";

const VERIFIED_PIXELS: Record<VerifiedBadgeSize, number> = { sm: 18, md: 22, lg: 28 };

export function resolveVerifiedBadgePixelSize(size: VerifiedBadgeSize | number = "md"): number {
	if (typeof size === "number") {
		return Number.isFinite(size) && size > 0 ? size : VERIFIED_PIXELS.md;
	}
	return VERIFIED_PIXELS[size];
}

export function resolveVerifiedBadgeStrokeWidth(pixelSize: number): number {
	return Math.max(2, Math.min(4, pixelSize * 0.16));
}

export type StatusDotState = "QUEUED" | "BUILDING" | "ERROR" | "READY" | "CANCELED";
export type StatusDotTone = "neutral" | "active" | "success" | "warning" | "error";
export type StatusDotSize = "sm" | "md" | "lg";

export const STATUS_DOT_STATES: readonly StatusDotState[] = [
	"QUEUED",
	"BUILDING",
	"READY",
	"ERROR",
	"CANCELED",
];

export const STATUS_DOT_TONES: readonly StatusDotTone[] = [
	"neutral",
	"active",
	"success",
	"warning",
	"error",
];

export const STATUS_DOT_SIZE_CONFIG: Record<
	StatusDotSize,
	{ dot: number; container: number; rippleSpread: string }
> = {
	sm: { dot: 6, container: 14, rippleSpread: "7px" },
	md: { dot: 8, container: 20, rippleSpread: "9px" },
	lg: { dot: 10, container: 26, rippleSpread: "11px" },
};

const STATE_MAP: Record<
	StatusDotState,
	{ tone: StatusDotTone; label: string; animate: boolean; colorToken?: string }
> = {
	QUEUED: { tone: "neutral", label: "Queued", animate: false, colorToken: "var(--vs-dot-queued)" },
	BUILDING: { tone: "warning", label: "Building", animate: true },
	ERROR: { tone: "error", label: "Error", animate: false },
	READY: { tone: "success", label: "Ready", animate: false },
	CANCELED: {
		tone: "neutral",
		label: "Canceled",
		animate: false,
		colorToken: "var(--vs-dot-canceled)",
	},
};

const TONE_MAP: Record<StatusDotTone, { colorToken: string; label: string }> = {
	neutral: { colorToken: "var(--muted-foreground)", label: "Neutral" },
	active: { colorToken: "var(--primary)", label: "Active" },
	success: { colorToken: "var(--vs-success)", label: "Success" },
	warning: { colorToken: "var(--vs-warning)", label: "Warning" },
	error: { colorToken: "var(--destructive)", label: "Error" },
};

export function resolveStatusDotConfig(input: {
	state?: StatusDotState;
	tone?: StatusDotTone;
	animate?: boolean;
}) {
	if (input.state) {
		const s = STATE_MAP[input.state];
		const t = TONE_MAP[s.tone];
		return {
			tone: s.tone,
			label: s.label,
			animate: input.animate ?? s.animate,
			color: s.colorToken ?? t.colorToken,
		};
	}
	const tone = input.tone ?? "neutral";
	const t = TONE_MAP[tone];
	return {
		tone,
		label: t.label,
		animate: input.animate ?? tone === "active",
		color: t.colorToken,
	};
}

export function buildMatrixCells(gridSize = 5) {
	return Array.from({ length: gridSize * gridSize }, (_, index) => {
		const row = Math.floor(index / gridSize);
		const col = index % gridSize;
		const phase = gridSize <= 1 ? 0 : (row + col) / (2 * (gridSize - 1));
		return { index, row, col, phase };
	});
}

export function clamp(value: number, min: number, max: number): number {
	return Math.min(Math.max(value, min), max);
}

export function resolveBounds(min: number, max: number) {
	return { min: Math.min(min, max), max: Math.max(min, max) };
}

export function normalizeProgressValue(
	value: number | null | undefined,
	bounds: { min: number; max: number },
): number | null {
	if (value === null) return null;
	const n = value ?? 0;
	if (!Number.isFinite(n)) return bounds.min;
	return clamp(n, bounds.min, bounds.max);
}

export function toProgressPercent(value: number, min: number, max: number): number {
	const range = max - min;
	if (range <= 0) return value >= max ? 100 : 0;
	return clamp(((value - min) / range) * 100, 0, 100);
}

const WWW_PREFIX_RE = /^www\./;
const GOOGLE_FAVICON_RE = /google\.com\/s2\/favicons/;

export function extractDomain(input: string): string | null {
	if (!input.trim()) return null;
	try {
		const raw = input.includes("://") ? input : `https://${input}`;
		const url = new URL(raw);
		const host = url.hostname.replace(WWW_PREFIX_RE, "");
		if (host.includes(".") && host.split(".").every(Boolean)) return host;
		return null;
	} catch {
		const cleaned = input.trim().replace(WWW_PREFIX_RE, "");
		if (cleaned.includes(".") && cleaned.split(".").every(Boolean)) return cleaned;
		return null;
	}
}

export function getFaviconCandidates(domain: string, size = 64): string[] {
	const origin = `https://${domain}`;
	return [
		`https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(origin)}&sz=${size}`,
		`https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=${size}`,
		`https://icons.duckduckgo.com/ip3/${encodeURIComponent(domain)}.ico`,
	];
}

export function isLikelyDefaultFavicon(
	url: string,
	image: { naturalWidth: number; naturalHeight: number },
): boolean {
	if (!GOOGLE_FAVICON_RE.test(url)) return false;
	return image.naturalWidth <= 16 && image.naturalHeight <= 16;
}

export function resolveFaviconCandidates(input: {
	domain: string | null;
	faviconUrl?: string;
	candidates?: readonly string[];
	resolveRemote?: boolean;
	faviconSize?: number;
}): string[] {
	const override = input.faviconUrl?.trim();
	if (override) return [override];
	if (input.candidates && input.candidates.length > 0) {
		return input.candidates.map((c) => c.trim()).filter(Boolean);
	}
	if (input.resolveRemote && input.domain) {
		return getFaviconCandidates(input.domain, input.faviconSize ?? 64);
	}
	return [];
}

export const FAVICON_FALLBACK_CHAIN = [BROKEN_FAVICON_URL, FAVICON_SITES[1].faviconUrl] as const;

export const INITIAL_DISMISSIBLE_TAGS = [
	{ id: "design", label: "Design", color: "purple" as const },
	{ id: "ready", label: "Ready", color: "success" as const },
	{ id: "review", label: "Review", color: "warning" as const },
	{ id: "bug", label: "Urgent", color: "error" as const },
];
