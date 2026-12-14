export const scenario =
	typeof location === "undefined"
		? "default"
		: new URLSearchParams(location.search).get("case") || "default";

export function isReducedMotion(): boolean {
	if (typeof window === "undefined") return false;
	return (
		document.documentElement.classList.contains("reduce") ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

// ---------------------------------------------------------------------------
// 1. Feedback
// ---------------------------------------------------------------------------

export const FEEDBACK_LABEL = "Valar UI";
export const FEEDBACK_PLACEHOLDER = "告诉我们哪里可以做得更好…";

export function createFeedbackSubmit(
	shouldFail: boolean,
	onLog: (event: string, ...args: unknown[]) => void,
) {
	let attempts = 0;
	return async (value: string) => {
		onLog("submit", value);
		await new Promise((r) => setTimeout(r, isReducedMotion() ? 60 : 320));
		attempts += 1;
		if (shouldFail) {
			onLog("error", `提交失败（第 ${attempts} 次）`);
			throw new Error("模拟网络异常，请重试");
		}
		onLog("sent", value);
	};
}

// ---------------------------------------------------------------------------
// 2. Team Invitation
// ---------------------------------------------------------------------------

export type TeamMember = {
	id: string;
	name: string;
	email: string;
	role: string;
	avatar?: string;
};

export type PendingInvite = {
	id: string;
	email: string;
	sentAt?: string;
};

export const TEAM_ROLES = ["Owner", "Editor", "Viewer"];

export const INITIAL_MEMBERS: TeamMember[] = [
	{ id: "m-1", name: "Alice Chen", email: "alice@valar.dev", role: "Owner" },
	{ id: "m-2", name: "Ben Lin", email: "ben@valar.dev", role: "Editor" },
	{ id: "m-3", name: "Cara Wu", email: "cara@valar.dev", role: "Viewer" },
];

export const INITIAL_PENDING: PendingInvite[] = [
	{ id: "p-1", email: "dana@valar.dev", sentAt: "Sent 2d ago" },
];

export function initialsOf(name: string): string {
	return name
		.split(" ")
		.map((part) => part[0])
		.filter(Boolean)
		.slice(0, 2)
		.join("")
		.toUpperCase();
}

// ---------------------------------------------------------------------------
// 3. Setup Checklist
// ---------------------------------------------------------------------------

export type ChecklistStep = {
	id: string;
	title: string;
	description: string;
	icon: "workspace" | "invite" | "deploy";
};

export const CHECKLIST_STEPS: ChecklistStep[] = [
	{
		id: "workspace",
		title: "创建工作空间",
		description: "配置团队名称与默认访问权限",
		icon: "workspace",
	},
	{
		id: "invite",
		title: "邀请协作成员",
		description: "添加同事并分配编辑或审阅角色",
		icon: "invite",
	},
	{
		id: "deploy",
		title: "连接构建流水线",
		description: "绑定仓库并在提交后自动检查",
		icon: "deploy",
	},
];

export function getInitialCompletedIds(caseName: string): string[] {
	if (caseName === "complete") return CHECKLIST_STEPS.map((s) => s.id);
	if (caseName === "empty") return [];
	return ["workspace"];
}

export function clampFraction(value: number): number {
	return Math.min(Math.max(value, 0), 1);
}

// ---------------------------------------------------------------------------
// 4. File Upload
// ---------------------------------------------------------------------------

export type FileUploadStatus = "uploading" | "done" | "error";

export type FileUploadRejectReason =
	| "accept"
	| "max-size"
	| "max-files"
	| "duplicate"
	| "validation"
	| "disabled";

export type FileUploadItem = {
	id: string;
	file: File;
	preview?: string;
	progress: number;
	status: FileUploadStatus;
	error?: string;
};

export type FileUploadUploadContext = {
	setProgress: (progress: number) => void;
	signal?: AbortSignal;
};

export function clampProgress(value: number): number {
	if (!Number.isFinite(value)) return 0;
	return Math.min(100, Math.max(0, value));
}

export function formatBytes(bytes: number): string {
	if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function fileSignature(file: File): string {
	return `${file.name}:${file.size}:${file.lastModified}`;
}

export function buildFileId(file: File): string {
	return `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`;
}

export function matchesAccept(file: File, accept?: string): boolean {
	if (!accept?.trim()) return true;
	const fileName = file.name.toLowerCase();
	const fileType = file.type.toLowerCase();
	return accept
		.split(",")
		.map((entry) => entry.trim().toLowerCase())
		.some((entry) => {
			if (!entry) return false;
			if (entry.endsWith("/*")) return fileType.startsWith(entry.slice(0, -1));
			if (entry.startsWith(".")) return fileName.endsWith(entry);
			if (entry.includes("/")) return fileType === entry;
			return fileName.endsWith(`.${entry}`) || fileType === entry;
		});
}

export function buildDropzoneHint(opts: {
	accept?: string;
	maxFiles?: number;
	maxSize?: number;
}): string {
	const parts: string[] = [];
	if (opts.accept?.trim()) {
		parts.push(
			opts.accept
				.split(",")
				.map((e) => e.trim())
				.filter(Boolean)
				.join(", "),
		);
	} else {
		parts.push("Images, videos, audio, or documents");
	}
	if (typeof opts.maxSize === "number" && opts.maxSize > 0) {
		parts.push(`Max ${formatBytes(opts.maxSize)} per file`);
	}
	if (typeof opts.maxFiles === "number") {
		parts.push(opts.maxFiles === 1 ? "1 file only" : `Up to ${opts.maxFiles} files`);
	}
	return parts.join(" · ");
}

export function kindOfFile(file: File): "image" | "video" | "audio" | "doc" {
	if (file.type.startsWith("image/")) return "image";
	if (file.type.startsWith("video/")) return "video";
	if (file.type.startsWith("audio/")) return "audio";
	return "doc";
}

export function createPreviewUrl(file: File): string | undefined {
	if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
		return URL.createObjectURL(file);
	}
	return undefined;
}

export function revokePreview(item: FileUploadItem): void {
	if (!item.preview) return;
	URL.revokeObjectURL(item.preview);
	item.preview = undefined;
}

export function syncInputFiles(input: HTMLInputElement | null, items: FileUploadItem[]): void {
	if (!input) return;
	try {
		const dt = new DataTransfer();
		for (const item of items) {
			if (item.status !== "error") dt.items.add(item.file);
		}
		input.files = dt.files;
	} catch {
		// DataTransfer unsupported
	}
}

export function validateIncomingFiles(params: {
	accept?: string;
	currentCount: number;
	files: File[];
	maxFiles?: number;
	maxSize?: number;
	multiple: boolean;
	preventDuplicates: boolean;
	existingSignatures: Set<string>;
	validateFile?: (file: File) => boolean | string;
}): {
	accepted: File[];
	rejected: File[];
	rejectionMessages: string[];
	reason: FileUploadRejectReason;
} {
	const accepted: File[] = [];
	const rejected: File[] = [];
	const rejectionMessages: string[] = [];
	let reason: FileUploadRejectReason = "validation";
	const availableSlots = !params.multiple
		? params.maxFiles === 0
			? 0
			: 1
		: typeof params.maxFiles === "number"
			? Math.max(params.maxFiles - params.currentCount, 0)
			: Number.POSITIVE_INFINITY;

	for (const file of params.files) {
		if (accepted.length >= availableSlots) {
			rejected.push(file);
			reason = "max-files";
			rejectionMessages.push(
				typeof params.maxFiles === "number"
					? `Maximum of ${params.maxFiles} file${params.maxFiles === 1 ? "" : "s"} reached`
					: "File limit reached",
			);
			continue;
		}
		if (!matchesAccept(file, params.accept)) {
			rejected.push(file);
			reason = "accept";
			rejectionMessages.push(`${file.name} is not an accepted file type`);
			continue;
		}
		if (typeof params.maxSize === "number" && params.maxSize > 0 && file.size > params.maxSize) {
			rejected.push(file);
			reason = "max-size";
			rejectionMessages.push(`${file.name} exceeds the ${formatBytes(params.maxSize)} limit`);
			continue;
		}
		if (params.validateFile) {
			let res: boolean | string = true;
			try {
				res = params.validateFile(file);
			} catch {
				res = `${file.name} failed validation`;
			}
			if (res !== true) {
				rejected.push(file);
				reason = "validation";
				rejectionMessages.push(typeof res === "string" ? res : `${file.name} failed validation`);
				continue;
			}
		}
		const sig = fileSignature(file);
		if (params.preventDuplicates && params.existingSignatures.has(sig)) {
			rejected.push(file);
			reason = "duplicate";
			rejectionMessages.push(`${file.name} is already in the queue`);
			continue;
		}
		accepted.push(file);
		params.existingSignatures.add(sig);
	}
	return { accepted, rejected, rejectionMessages, reason };
}

/** Deterministic local synthetic files (no network). */
export function createSeedFiles(caseName: string): File[] {
	if (caseName === "empty") return [];
	const spec = new File(["Valar workflow specification content."], "design-spec.pdf", {
		type: "application/pdf",
		lastModified: 1700000000000,
	});
	if (caseName === "disabled" || caseName === "error") {
		return [spec];
	}
	// Tiny valid SVG image for local preview
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="16" fill="#3b82f6"/><circle cx="48" cy="40" r="16" fill="#fff" opacity="0.9"/><rect x="24" y="62" width="48" height="12" rx="6" fill="#fff" opacity="0.75"/></svg>`;
	const img = new File([svg], "cover-preview.svg", {
		type: "image/svg+xml",
		lastModified: 1700000001000,
	});
	return [spec, img];
}

function waitAbortable(ms: number, signal?: AbortSignal): Promise<void> {
	if (signal?.aborted) return Promise.reject(new DOMException("Aborted", "AbortError"));
	return new Promise((resolve, reject) => {
		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		const onAbort = () => {
			clearTimeout(timer);
			reject(new DOMException("Aborted", "AbortError"));
		};
		signal?.addEventListener("abort", onAbort, { once: true });
	});
}

export function createRetryableUploader(onLog: (event: string, ...args: unknown[]) => void) {
	const attempts = new Map<string, number>();
	return async (file: File, ctx: FileUploadUploadContext) => {
		const count = (attempts.get(file.name) ?? 0) + 1;
		attempts.set(file.name, count);
		const stepMs = isReducedMotion() ? 30 : 120;
		ctx.setProgress(35);
		await waitAbortable(stepMs, ctx.signal);
		if (ctx.signal?.aborted) return;
		if (count === 1) {
			onLog("upload-error", file.name);
			throw new Error("网络中断，点击重试");
		}
		ctx.setProgress(80);
		await waitAbortable(stepMs, ctx.signal);
		if (ctx.signal?.aborted) return;
		ctx.setProgress(100);
		onLog("upload-ok", file.name);
	};
}

// ---------------------------------------------------------------------------
// 5. Bento Builder
// ---------------------------------------------------------------------------

export type BentoTile = {
	id: string;
	x: number;
	y: number;
	w: number;
	h: number;
	hue: number;
	label: string;
};

export const BENTO_LABELS = ["Overview", "Analytics", "Revenue", "Uptime", "Calendar", "Team"];

const BENTO_DEFAULT_PATTERN = [
	{ w: 2, h: 2, hue: 265, label: "Overview" },
	{ w: 2, h: 1, hue: 200, label: "Analytics" },
	{ w: 1, h: 1, hue: 340, label: "Revenue" },
	{ w: 1, h: 1, hue: 30, label: "Uptime" },
	{ w: 2, h: 1, hue: 160, label: "Calendar" },
	{ w: 1, h: 1, hue: 290, label: "Team" },
];

export function buildDefaultBentoTiles(cols: number): BentoTile[] {
	let x = 0;
	let y = 0;
	let rowSpan = 1;
	return BENTO_DEFAULT_PATTERN.map((tile, index) => {
		const w = Math.min(tile.w, cols);
		if (x + w > cols) {
			x = 0;
			y += rowSpan;
			rowSpan = 1;
		}
		const placed: BentoTile = {
			id: String(index + 1),
			x,
			y,
			w,
			h: tile.h,
			hue: tile.hue,
			label: tile.label,
		};
		x += w;
		rowSpan = Math.max(rowSpan, tile.h);
		return placed;
	});
}

export function rectsOverlap(
	a: { x: number; y: number; w: number; h: number },
	b: { x: number; y: number; w: number; h: number },
): boolean {
	return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function boundingBox(rects: Array<{ x: number; y: number; w: number; h: number }>) {
	const minX = Math.min(...rects.map((r) => r.x));
	const minY = Math.min(...rects.map((r) => r.y));
	const maxX = Math.max(...rects.map((r) => r.x + r.w));
	const maxY = Math.max(...rects.map((r) => r.y + r.h));
	return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}

export function tilesExactlyFill(
	tiles: Array<{ x: number; y: number; w: number; h: number }>,
	target: { x: number; y: number; w: number; h: number },
): boolean {
	if (tiles.length === 0) return false;
	const box = boundingBox(tiles);
	if (
		box.x !== target.x ||
		box.y !== target.y ||
		box.w !== target.w ||
		box.h !== target.h
	) {
		return false;
	}
	const area = tiles.reduce((sum, t) => sum + t.w * t.h, 0);
	return area === target.w * target.h;
}

export function clampSizeToAvoidOverlap(
	others: Array<{ x: number; y: number; w: number; h: number }>,
	x: number,
	y: number,
	w: number,
	h: number,
): { w: number; h: number } {
	let clampedW = w;
	while (clampedW > 1 && others.some((t) => rectsOverlap({ x, y, w: clampedW, h }, t))) {
		clampedW--;
	}
	let clampedH = h;
	while (clampedH > 1 && others.some((t) => rectsOverlap({ x, y, w: clampedW, h: clampedH }, t))) {
		clampedH--;
	}
	return { w: clampedW, h: clampedH };
}

export function commitBentoMove(tiles: BentoTile[], id: string, x: number, y: number): BentoTile[] {
	const moving = tiles.find((t) => t.id === id);
	if (!moving) return tiles;
	const movedRect = { x, y, w: moving.w, h: moving.h };
	const overlapping = tiles.filter((t) => t.id !== id && rectsOverlap(movedRect, t));
	if (overlapping.length === 0) {
		return tiles.map((t) => (t.id === id ? { ...t, x, y } : t));
	}
	const [only] = overlapping;
	if (overlapping.length === 1 && only.w === moving.w && only.h === moving.h) {
		return tiles.map((t) => {
			if (t.id === id) return { ...t, x, y };
			if (t.id === only.id) return { ...t, x: moving.x, y: moving.y };
			return t;
		});
	}
	if (!tilesExactlyFill(overlapping, movedRect)) return tiles;
	const dx = moving.x - movedRect.x;
	const dy = moving.y - movedRect.y;
	const displaced = new Set(overlapping.map((t) => t.id));
	return tiles.map((t) => {
		if (t.id === id) return { ...t, x, y };
		if (displaced.has(t.id)) return { ...t, x: t.x + dx, y: t.y + dy };
		return t;
	});
}

export function generateBentoCode(
	tiles: BentoTile[],
	cols: number,
	rowHeight: number,
	gap: number,
	cornerRadius: number,
): string {
	const items = tiles
		.map(
			(t) =>
				`  { x: ${t.x}, y: ${t.y}, w: ${t.w}, h: ${t.h}, hue: ${t.hue}, label: ${JSON.stringify(t.label)} },`,
		)
		.join("\n");
	return `// Bento layout — ${cols} cols, ${rowHeight}px row, ${gap}px gap, ${cornerRadius}px radius\nconst tiles = [\n${items}\n];`;
}

export function makeNextBentoTile(tiles: BentoTile[], nextIndex: number): BentoTile {
	const maxY = tiles.reduce((m, t) => Math.max(m, t.y + t.h), 0);
	return {
		id: `tile-${nextIndex}`,
		x: 0,
		y: maxY,
		w: 2,
		h: 1,
		hue: (nextIndex * 53) % 360,
		label: BENTO_LABELS[nextIndex % BENTO_LABELS.length],
	};
}

export function getBentoConfig(caseName: string) {
	if (caseName === "dense") {
		return { cols: 3, rowHeight: 56, gap: 6, cornerRadius: 10 };
	}
	return { cols: 4, rowHeight: 62, gap: 8, cornerRadius: 12 };
}
