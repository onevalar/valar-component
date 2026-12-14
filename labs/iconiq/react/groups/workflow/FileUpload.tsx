import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentMedia,
	AttachmentTitle,
} from "@valar/react-ui/attachment";
import { Button } from "@valar/react-ui/button";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
	buildDropzoneHint,
	buildFileId,
	clampProgress,
	createPreviewUrl,
	fileSignature,
	formatBytes,
	isReducedMotion,
	kindOfFile,
	revokePreview,
	syncInputFiles,
	validateIncomingFiles,
	type FileUploadItem,
	type FileUploadRejectReason,
	type FileUploadUploadContext,
} from "../../../groups/workflow/data";

export type FileUploadProps = {
	accept?: string;
	defaultValue?: File[];
	disabled?: boolean;
	maxFiles?: number;
	maxSize?: number;
	multiple?: boolean;
	name?: string;
	preventDuplicates?: boolean;
	simulateUpload?: boolean;
	validateFile?: (file: File) => boolean | string;
	onUpload?: (file: File, ctx: FileUploadUploadContext) => Promise<void>;
	onFilesChange?: (files: File[]) => void;
	onFileRemove?: (file: File, next: File[]) => void;
	onReject?: (files: File[], reason: FileUploadRejectReason, message: string) => void;
	onUploadComplete?: (files: File[]) => void;
};

const RING_R = 16;
const RING_C = 2 * Math.PI * RING_R;

function createItem(file: File): FileUploadItem {
	return {
		id: buildFileId(file),
		file,
		preview: createPreviewUrl(file),
		progress: 0,
		status: "uploading",
	};
}

function FileKindIcon({ kind }: { kind: ReturnType<typeof kindOfFile> }) {
	if (kind === "image")
		return (
			<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<rect width="18" height="18" x="3" y="3" rx="2" />
				<circle cx="9" cy="9" r="2" />
				<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
			</svg>
		);
	if (kind === "video")
		return (
			<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
				<rect x="2" y="6" width="14" height="12" rx="2" />
			</svg>
		);
	if (kind === "audio")
		return (
			<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<path d="M9 18V5l12-2v13" />
				<circle cx="6" cy="18" r="3" />
				<circle cx="18" cy="16" r="3" />
			</svg>
		);
	return (
		<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
			<path d="M14 2v4a2 2 0 0 0 2 2h4" />
		</svg>
	);
}

export function FileUpload({
	accept,
	defaultValue,
	disabled = false,
	maxFiles,
	maxSize,
	multiple = true,
	name,
	preventDuplicates = false,
	simulateUpload,
	validateFile,
	onUpload,
	onFilesChange,
	onFileRemove,
	onReject,
	onUploadComplete,
}: FileUploadProps) {
	const uid = useId();
	const shouldSimulate = (simulateUpload ?? !onUpload) && !onUpload;
	const [items, setItems] = useState<FileUploadItem[]>(() =>
		defaultValue?.length ? defaultValue.map(createItem) : [],
	);
	const [isDragging, setIsDragging] = useState(false);
	const [inlineError, setInlineError] = useState<string | null>(null);
	const [liveMessage, setLiveMessage] = useState("");

	const rootRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const itemsRef = useRef(items);
	const mountedRef = useRef(true);
	const controllersRef = useRef(new Map<string, AbortController>());
	const reportedSigRef = useRef("");
	const completedSigRef = useRef("");

	itemsRef.current = items;

	const atMaxFiles = typeof maxFiles === "number" && maxFiles > 0 && items.length >= maxFiles;

	const abortItem = useCallback((id: string) => {
		const ctrl = controllersRef.current.get(id);
		if (ctrl) {
			ctrl.abort();
			controllersRef.current.delete(id);
		}
	}, []);

	const updateItem = useCallback(
		(id: string, patch: Partial<FileUploadItem>, controller?: AbortController) => {
			if (!mountedRef.current) return;
			if (controller && (controller.signal.aborted || controllersRef.current.get(id) !== controller)) {
				return;
			}
			setItems((cur) => cur.map((it) => (it.id === id ? { ...it, ...patch } : it)));
		},
		[],
	);

	const runUpload = useCallback(
		async (id: string) => {
			if (!onUpload || controllersRef.current.has(id)) return;
			const target = itemsRef.current.find((it) => it.id === id);
			if (!target) return;
			const controller = new AbortController();
			controllersRef.current.set(id, controller);
			try {
				await onUpload(target.file, {
					signal: controller.signal,
					setProgress: (p) => updateItem(id, { progress: clampProgress(p) }, controller),
				});
				if (
					!mountedRef.current ||
					controller.signal.aborted ||
					controllersRef.current.get(id) !== controller
				) {
					return;
				}
				updateItem(id, { status: "done", progress: 100 }, controller);
				setLiveMessage(`${target.file.name} upload complete`);
			} catch (err) {
				if (
					!mountedRef.current ||
					controller.signal.aborted ||
					controllersRef.current.get(id) !== controller
				) {
					return;
				}
				const msg = err instanceof Error ? err.message : "Upload failed";
				updateItem(id, { status: "error", error: msg, progress: 0 }, controller);
				setLiveMessage(`${target.file.name} upload failed`);
			} finally {
				if (controllersRef.current.get(id) === controller) {
					controllersRef.current.delete(id);
				}
			}
		},
		[onUpload, updateItem],
	);

	useEffect(() => {
		mountedRef.current = true;
		return () => {
			mountedRef.current = false;
			for (const ctrl of controllersRef.current.values()) ctrl.abort();
			controllersRef.current.clear();
			for (const it of itemsRef.current) revokePreview(it);
		};
	}, []);

	useEffect(() => {
		syncInputFiles(inputRef.current, items);
	}, [items]);

	useEffect(() => {
		if (!onUpload) return;
		for (const it of itemsRef.current) {
			if (it.status === "uploading" && !controllersRef.current.has(it.id)) {
				runUpload(it.id);
			}
		}
	}, [items, onUpload, runUpload]);

	useEffect(() => {
		if (!shouldSimulate) return;
		const stepMs = isReducedMotion() ? 40 : 240;
		const timer = window.setInterval(() => {
			setItems((cur) => {
				let changed = false;
				const next = cur.map((it) => {
					if (it.status !== "uploading") return it;
					changed = true;
					const p = Math.min(100, it.progress + 28);
					return p >= 100 ? { ...it, progress: 100, status: "done" as const } : { ...it, progress: p };
				});
				return changed ? next : cur;
			});
		}, stepMs);
		return () => window.clearInterval(timer);
	}, [shouldSimulate]);

	const sig = items.map((it) => it.id).join("|");
	useEffect(() => {
		if (reportedSigRef.current === sig) return;
		reportedSigRef.current = sig;
		onFilesChange?.(items.map((it) => it.file));
	}, [sig, items, onFilesChange]);

	useEffect(() => {
		if (items.length === 0) {
			completedSigRef.current = "";
			return;
		}
		if (items.some((it) => it.status !== "done")) return;
		if (completedSigRef.current === sig) return;
		completedSigRef.current = sig;
		onUploadComplete?.(items.map((it) => it.file));
	}, [sig, items, onUploadComplete]);

	const addFiles = useCallback(
		(incoming: FileList | File[]) => {
			const list = Array.from(incoming);
			if (disabled) {
				setInlineError("File upload is disabled.");
				onReject?.(list, "disabled", "File upload is disabled.");
				return;
			}
			const existing = new Set(itemsRef.current.map((it) => fileSignature(it.file)));
			const validation = validateIncomingFiles({
				accept,
				currentCount: itemsRef.current.length,
				files: list,
				maxFiles,
				maxSize,
				multiple,
				preventDuplicates,
				existingSignatures: existing,
				validateFile,
			});
			if (validation.rejected.length > 0) {
				const msg = validation.rejectionMessages[0] ?? "Some files were rejected.";
				setInlineError(msg);
				onReject?.(validation.rejected, validation.reason, msg);
			} else {
				setInlineError(null);
			}
			if (validation.accepted.length === 0) return;
			const created = validation.accepted.map(createItem);
			const next = multiple ? [...created, ...itemsRef.current] : created.slice(0, 1);
			const limited = typeof maxFiles === "number" ? next.slice(0, maxFiles) : next;
			const keptIds = new Set(limited.map((it) => it.id));
			for (const old of itemsRef.current) {
				if (!keptIds.has(old.id)) {
					abortItem(old.id);
					revokePreview(old);
				}
			}
			setItems(limited);
			setLiveMessage(`${created.length} file(s) added`);
		},
		[
			abortItem,
			accept,
			disabled,
			maxFiles,
			maxSize,
			multiple,
			onReject,
			preventDuplicates,
			validateFile,
		],
	);

	useEffect(() => {
		const root = rootRef.current;
		if (!root) return;
		const onPaste = (e: ClipboardEvent) => {
			if (disabled || !root.contains(document.activeElement)) return;
			const pasted = Array.from(e.clipboardData?.files ?? []);
			if (pasted.length === 0) return;
			e.preventDefault();
			addFiles(pasted);
		};
		root.addEventListener("paste", onPaste);
		return () => root.removeEventListener("paste", onPaste);
	}, [addFiles, disabled]);

	const removeFile = (id: string) => {
		if (disabled) return;
		const target = itemsRef.current.find((it) => it.id === id);
		if (!target) return;
		abortItem(id);
		revokePreview(target);
		const next = itemsRef.current.filter((it) => it.id !== id);
		setItems(next);
		onFileRemove?.(
			target.file,
			next.map((it) => it.file),
		);
	};

	const clearAll = () => {
		if (disabled || itemsRef.current.length === 0) return;
		for (const it of itemsRef.current) {
			abortItem(it.id);
			revokePreview(it);
		}
		setItems([]);
		setInlineError(null);
	};

	const retryUpload = (id: string) => {
		if (disabled) return;
		abortItem(id);
		updateItem(id, { status: "uploading", progress: 0, error: undefined });
	};

	const totalDone = items.filter((it) => it.status === "done").length;
	const hasError = Boolean(inlineError) || items.some((it) => it.status === "error");
	const dzTitle =
		atMaxFiles && !isDragging
			? `Maximum of ${maxFiles} file${maxFiles === 1 ? "" : "s"} reached`
			: isDragging
				? "Release to upload"
				: "Drop, click, or paste to upload";

	return (
		<div className="wf-shell" ref={rootRef}>
			<div
				role="button"
				tabIndex={disabled || atMaxFiles ? -1 : 0}
				aria-label="Upload files"
				aria-disabled={disabled || atMaxFiles || undefined}
				aria-invalid={hasError || undefined}
				data-dragging={isDragging ? "true" : "false"}
				data-error={hasError ? "true" : "false"}
				className="wf-fu-dropzone wf-focusable"
				onClick={() => {
					if (!disabled && !atMaxFiles) inputRef.current?.click();
				}}
				onKeyDown={(e) => {
					if (disabled || atMaxFiles) return;
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						inputRef.current?.click();
					}
				}}
				onDragEnter={(e) => {
					e.preventDefault();
					if (!disabled && !atMaxFiles) setIsDragging(true);
				}}
				onDragOver={(e) => {
					e.preventDefault();
					if (!disabled && !atMaxFiles) e.dataTransfer.dropEffect = "copy";
				}}
				onDragLeave={(e) => {
					e.preventDefault();
					const rel = e.relatedTarget as Node | null;
					if (!rel || !e.currentTarget.contains(rel)) setIsDragging(false);
				}}
				onDrop={(e) => {
					e.preventDefault();
					setIsDragging(false);
					if (!disabled && !atMaxFiles && e.dataTransfer.files?.length) {
						addFiles(e.dataTransfer.files);
					}
				}}
			>
				<input
					ref={inputRef}
					id={uid}
					type="file"
					name={name}
					accept={accept}
					multiple={multiple}
					disabled={disabled}
					tabIndex={-1}
					aria-hidden="true"
					style={{ display: "none" }}
					onChange={(e) => {
						if (!disabled && e.target.files?.length) {
							addFiles(e.target.files);
							e.target.value = "";
						}
					}}
				/>
				<div className="wf-fu-stack" aria-hidden="true">
					<span className="wf-fu-stack-back" />
					<span className="wf-fu-stack-mid" />
					<span className="wf-fu-stack-front">
						<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
							<path d="M5 12h14M12 5v14" />
						</svg>
					</span>
				</div>
				<div className="wf-fu-dz-text">
					<p className="wf-fu-dz-title">{dzTitle}</p>
					<p className="wf-fu-dz-hint">{buildDropzoneHint({ accept, maxFiles, maxSize })}</p>
				</div>
				<span className="wf-fu-browse" aria-hidden="true">
					Browse ↗
				</span>
			</div>

			{inlineError ? (
				<p className="wf-fu-error" role="alert">
					{inlineError}
				</p>
			) : null}

			<p className="wf-sr-only" aria-live="polite">
				{liveMessage}
			</p>

			{items.length > 0 ? (
				<>
					<div className="wf-fu-list-head">
						<span className="wf-fu-lib" id={`${uid}-lib`}>
							Library
						</span>
						<div style={{ display: "flex", alignItems: "center", gap: 6 }}>
							<Button variant="ghost" size="xs" disabled={disabled} onClick={clearAll}>
								Clear all
							</Button>
							<span>
								<strong>{totalDone}</strong> of {items.length} ready
							</span>
						</div>
					</div>
					<ul className="wf-list" aria-labelledby={`${uid}-lib`}>
						{items.map((item) => {
							const kind = kindOfFile(item.file);
							const progress = item.status === "done" ? 100 : item.progress;
							const offset = RING_C - (clampProgress(progress) / 100) * RING_C;
							return (
								<li key={item.id}>
									<Attachment state={item.status} size="sm" className="wf-fu-row">
										<AttachmentMedia variant={item.preview ? "image" : "icon"} className="wf-fu-thumb">
											{item.preview ? (
												<img src={item.preview} alt="" aria-hidden="true" />
											) : (
												<>
													<svg
														className="wf-fu-ring"
														role="progressbar"
														aria-label={`Upload progress for ${item.file.name}`}
														aria-valuemin={0}
														aria-valuemax={100}
														aria-valuenow={Math.round(progress)}
														viewBox="0 0 36 36"
													>
														<circle cx="18" cy="18" r={RING_R} fill="none" stroke="var(--border)" strokeWidth="2.2" />
														<circle
															className="wf-fu-ring-bar"
															cx="18"
															cy="18"
															r={RING_R}
															fill="none"
															stroke="var(--primary)"
															strokeWidth="2.2"
															strokeLinecap="round"
															strokeDasharray={RING_C}
															strokeDashoffset={offset}
														/>
													</svg>
													<FileKindIcon kind={kind} />
												</>
											)}
										</AttachmentMedia>
										<AttachmentContent className="wf-fu-meta">
											<div className="wf-fu-name-row">
												<AttachmentTitle className="wf-fu-name">{item.file.name}</AttachmentTitle>
												{item.status === "done" ? (
													<span className="wf-fu-done-dot" aria-hidden="true">
														<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
															<path d="M20 6 9 17l-5-5" />
														</svg>
													</span>
												) : null}
											</div>
											<AttachmentDescription className="wf-fu-sub">
												<span style={{ textTransform: "uppercase" }}>{kind}</span>
												<span>·</span>
												<span>{formatBytes(item.file.size)}</span>
												{item.status === "uploading" ? (
													<span className="wf-fu-status-end">{Math.round(item.progress)}%</span>
												) : null}
												{item.status === "error" && item.error ? (
													<span className="wf-fu-status-end" data-error="true" role="alert">
														{item.error}
													</span>
												) : null}
											</AttachmentDescription>
										</AttachmentContent>
										<AttachmentActions className="wf-fu-actions">
											{item.status === "error" ? (
												<AttachmentAction
													aria-label={`Retry upload for ${item.file.name}`}
													disabled={disabled}
													onClick={() => retryUpload(item.id)}
												>
													<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
														<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
														<path d="M21 3v5h-5" />
													</svg>
												</AttachmentAction>
											) : null}
											<AttachmentAction
												className="wf-danger-btn"
												aria-label={`Remove ${item.file.name}`}
												disabled={disabled}
												onClick={() => removeFile(item.id)}
											>
												<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
													<path d="M18 6 6 18M6 6l12 12" />
												</svg>
											</AttachmentAction>
										</AttachmentActions>
									</Attachment>
								</li>
							);
						})}
					</ul>
				</>
			) : null}
		</div>
	);
}
