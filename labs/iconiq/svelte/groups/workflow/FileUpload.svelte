<script lang="ts">
	import {
		Attachment,
		AttachmentAction,
		AttachmentActions,
		AttachmentContent,
		AttachmentDescription,
		AttachmentMedia,
		AttachmentTitle,
	} from "@valar/svelte-ui/attachment";
	import { Button } from "@valar/svelte-ui/button";
	import { untrack } from "svelte";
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

	let {
		accept,
		defaultValue = [],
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
	}: {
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
	} = $props();

	const RING_R = 16;
	const RING_C = 2 * Math.PI * RING_R;
	const uid = `wf-fu-${Math.random().toString(36).slice(2, 8)}`;

	function createItem(file: File): FileUploadItem {
		return {
			id: buildFileId(file),
			file,
			preview: createPreviewUrl(file),
			progress: 0,
			status: "uploading",
		};
	}

	let items = $state<FileUploadItem[]>(untrack(() => defaultValue.map(createItem)));
	let isDragging = $state(false);
	let inlineError = $state<string | null>(null);
	let liveMessage = $state("");
	let rootEl = $state<HTMLDivElement | null>(null);
	let inputEl = $state<HTMLInputElement | null>(null);

	let mounted = true;
	const controllers = new Map<string, AbortController>();
	let reportedSig = "";
	let completedSig = "";

	const shouldSimulate = $derived((simulateUpload ?? !onUpload) && !onUpload);
	const atMaxFiles = $derived(
		typeof maxFiles === "number" && maxFiles > 0 && items.length >= maxFiles,
	);
	const totalDone = $derived(items.filter((it) => it.status === "done").length);
	const hasError = $derived(
		Boolean(inlineError) || items.some((it) => it.status === "error"),
	);
	const dzTitle = $derived(
		atMaxFiles && !isDragging
			? `Maximum of ${maxFiles} file${maxFiles === 1 ? "" : "s"} reached`
			: isDragging
				? "Release to upload"
				: "Drop, click, or paste to upload",
	);
	const dzHint = $derived(buildDropzoneHint({ accept, maxFiles, maxSize }));

	function abortItem(id: string) {
		const ctrl = controllers.get(id);
		if (ctrl) {
			ctrl.abort();
			controllers.delete(id);
		}
	}

	function updateItem(id: string, patch: Partial<FileUploadItem>, controller?: AbortController) {
		if (!mounted) return;
		if (controller && (controller.signal.aborted || controllers.get(id) !== controller)) return;
		items = items.map((it) => (it.id === id ? { ...it, ...patch } : it));
	}

	async function runUpload(id: string) {
		if (!onUpload || controllers.has(id)) return;
		const target = items.find((it) => it.id === id);
		if (!target) return;
		const controller = new AbortController();
		controllers.set(id, controller);
		updateItem(id, { status: "uploading", progress: 0, error: undefined }, controller);
		try {
			await onUpload(target.file, {
				signal: controller.signal,
				setProgress: (p) => updateItem(id, { progress: clampProgress(p) }, controller),
			});
			if (!mounted || controller.signal.aborted || controllers.get(id) !== controller) return;
			updateItem(id, { status: "done", progress: 100 }, controller);
			liveMessage = `${target.file.name} upload complete`;
		} catch (err) {
			if (!mounted || controller.signal.aborted || controllers.get(id) !== controller) return;
			const msg = err instanceof Error ? err.message : "Upload failed";
			updateItem(id, { status: "error", error: msg, progress: 0 }, controller);
			liveMessage = `${target.file.name} upload failed`;
		} finally {
			if (controllers.get(id) === controller) controllers.delete(id);
		}
	}

	function addFiles(incoming: FileList | File[]) {
		const list = Array.from(incoming);
		if (disabled) {
			inlineError = "File upload is disabled.";
			onReject?.(list, "disabled", "File upload is disabled.");
			return;
		}
		const existing = new Set(items.map((it) => fileSignature(it.file)));
		const validation = validateIncomingFiles({
			accept,
			currentCount: items.length,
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
			inlineError = msg;
			onReject?.(validation.rejected, validation.reason, msg);
		} else {
			inlineError = null;
		}
		if (validation.accepted.length === 0) return;
		const created = validation.accepted.map(createItem);
		const combined = multiple ? [...created, ...items] : created.slice(0, 1);
		const next = typeof maxFiles === "number" ? combined.slice(0, maxFiles) : combined;
		const keptIds = new Set(next.map((it) => it.id));
		for (const old of items) {
			if (!keptIds.has(old.id)) {
				abortItem(old.id);
				revokePreview(old);
			}
		}
		items = next;
		liveMessage = `${created.length} file(s) added`;
	}

	function removeFile(id: string) {
		if (disabled) return;
		const target = items.find((it) => it.id === id);
		if (!target) return;
		abortItem(id);
		revokePreview(target);
		const next = items.filter((it) => it.id !== id);
		items = next;
		onFileRemove?.(
			target.file,
			next.map((it) => it.file),
		);
	}

	function clearAll() {
		if (disabled || items.length === 0) return;
		for (const it of items) {
			abortItem(it.id);
			revokePreview(it);
		}
		items = [];
		inlineError = null;
	}

	function retryUpload(id: string) {
		if (disabled) return;
		abortItem(id);
		if (onUpload) {
			runUpload(id);
			return;
		}
		updateItem(id, { status: "uploading", progress: 0, error: undefined });
	}

	$effect(() => {
		const list = items;
		syncInputFiles(inputEl, list);
		if (onUpload) {
			for (const it of list) {
				if (it.status === "uploading" && !controllers.has(it.id)) {
					runUpload(it.id);
				}
			}
		}
		const sig = list.map((it) => it.id).join("|");
		if (reportedSig !== sig) {
			reportedSig = sig;
			onFilesChange?.(list.map((it) => it.file));
		}
		if (list.length === 0) {
			completedSig = "";
		} else if (!list.some((it) => it.status !== "done") && completedSig !== sig) {
			completedSig = sig;
			onUploadComplete?.(list.map((it) => it.file));
		}
	});

	$effect(() => {
		if (!shouldSimulate) return;
		const stepMs = isReducedMotion() ? 40 : 240;
		const timer = window.setInterval(() => {
			let changed = false;
			const next = items.map((it) => {
				if (it.status !== "uploading") return it;
				changed = true;
				const p = Math.min(100, it.progress + 28);
				return p >= 100
					? { ...it, progress: 100, status: "done" as const }
					: { ...it, progress: p };
			});
			if (changed) items = next;
		}, stepMs);
		return () => window.clearInterval(timer);
	});

	$effect(() => {
		const root = rootEl;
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
	});

	$effect(() => {
		mounted = true;
		return () => {
			mounted = false;
			for (const ctrl of controllers.values()) ctrl.abort();
			controllers.clear();
			for (const it of items) revokePreview(it);
		};
	});

	function progressOffset(item: FileUploadItem) {
		const p = item.status === "done" ? 100 : item.progress;
		return RING_C - (clampProgress(p) / 100) * RING_C;
	}
</script>

<div bind:this={rootEl} class="wf-shell">
	<div
		role="button"
		tabindex={disabled || atMaxFiles ? -1 : 0}
		aria-label="Upload files"
		aria-disabled={disabled || atMaxFiles || undefined}
		data-invalid={hasError ? "true" : undefined}
		data-dragging={isDragging ? "true" : "false"}
		data-error={hasError ? "true" : "false"}
		class="wf-fu-dropzone wf-focusable"
		onclick={() => {
			if (!disabled && !atMaxFiles) inputEl?.click();
		}}
		onkeydown={(e) => {
			if (!disabled && !atMaxFiles && (e.key === "Enter" || e.key === " ")) {
				e.preventDefault();
				inputEl?.click();
			}
		}}
		ondragenter={(e) => {
			e.preventDefault();
			if (!disabled && !atMaxFiles) isDragging = true;
		}}
		ondragover={(e) => {
			e.preventDefault();
			if (!disabled && !atMaxFiles && e.dataTransfer) e.dataTransfer.dropEffect = "copy";
		}}
		ondragleave={(e) => {
			e.preventDefault();
			const rel = e.relatedTarget as Node | null;
			if (!rel || !e.currentTarget.contains(rel)) isDragging = false;
		}}
		ondrop={(e) => {
			e.preventDefault();
			isDragging = false;
			if (!disabled && !atMaxFiles && e.dataTransfer?.files?.length) {
				addFiles(e.dataTransfer.files);
			}
		}}
	>
		<input
			bind:this={inputEl}
			id={uid}
			type="file"
			{name}
			{accept}
			{multiple}
			{disabled}
			tabindex={-1}
			aria-hidden="true"
			style="display: none"
			onchange={(e) => {
				const el = e.currentTarget;
				if (!disabled && el.files?.length) {
					addFiles(el.files);
					el.value = "";
				}
			}}
		/>
		<div class="wf-fu-stack" aria-hidden="true">
			<span class="wf-fu-stack-back"></span>
			<span class="wf-fu-stack-mid"></span>
			<span class="wf-fu-stack-front">
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
					<path d="M5 12h14M12 5v14" />
				</svg>
			</span>
		</div>
		<div class="wf-fu-dz-text">
			<p class="wf-fu-dz-title">{dzTitle}</p>
			<p class="wf-fu-dz-hint">{dzHint}</p>
		</div>
		<span class="wf-fu-browse" aria-hidden="true">Browse ↗</span>
	</div>

	{#if inlineError}
		<p class="wf-fu-error" role="alert">{inlineError}</p>
	{/if}
	<p class="wf-sr-only" aria-live="polite">{liveMessage}</p>

	{#if items.length > 0}
		<div class="wf-fu-list-head">
			<span class="wf-fu-lib" id={`${uid}-lib`}>Library</span>
			<div style="display: flex; align-items: center; gap: 6px">
				<Button variant="ghost" size="xs" {disabled} onclick={clearAll}>
					Clear all
				</Button>
				<span>
					<strong>{totalDone}</strong> of {items.length} ready
				</span>
			</div>
		</div>
		<ul class="wf-list" aria-labelledby={`${uid}-lib`}>
			{#each items as item (item.id)}
				<li>
					<Attachment state={item.status} size="sm" class="wf-fu-row">
						<AttachmentMedia variant={item.preview ? "image" : "icon"} class="wf-fu-thumb">
							{#if item.preview}
								<img src={item.preview} alt="" aria-hidden="true" />
							{:else}
								<svg
									class="wf-fu-ring"
									role="progressbar"
									aria-label={`Upload progress for ${item.file.name}`}
									aria-valuemin={0}
									aria-valuemax={100}
									aria-valuenow={Math.round(item.status === "done" ? 100 : item.progress)}
									viewBox="0 0 36 36"
								>
									<circle cx="18" cy="18" r={RING_R} fill="none" stroke="var(--border)" stroke-width="2.2" />
									<circle
										class="wf-fu-ring-bar"
										cx="18"
										cy="18"
										r={RING_R}
										fill="none"
										stroke="var(--primary)"
										stroke-width="2.2"
										stroke-linecap="round"
										stroke-dasharray={RING_C}
										stroke-dashoffset={progressOffset(item)}
									/>
								</svg>
								<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
									<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
									<path d="M14 2v4a2 2 0 0 0 2 2h4" />
								</svg>
							{/if}
						</AttachmentMedia>
						<AttachmentContent class="wf-fu-meta">
							<div class="wf-fu-name-row">
								<AttachmentTitle class="wf-fu-name">{item.file.name}</AttachmentTitle>
								{#if item.status === "done"}
									<span class="wf-fu-done-dot" aria-hidden="true">
										<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5">
											<path d="M20 6 9 17l-5-5" />
										</svg>
									</span>
								{/if}
							</div>
							<AttachmentDescription class="wf-fu-sub">
								<span style="text-transform: uppercase">{kindOfFile(item.file)}</span>
								<span>·</span>
								<span>{formatBytes(item.file.size)}</span>
								{#if item.status === "uploading"}
									<span class="wf-fu-status-end">{Math.round(item.progress)}%</span>
								{/if}
								{#if item.status === "error" && item.error}
									<span class="wf-fu-status-end" data-error="true" role="alert">{item.error}</span>
								{/if}
							</AttachmentDescription>
						</AttachmentContent>
						<AttachmentActions class="wf-fu-actions">
							{#if item.status === "error"}
								<AttachmentAction
									aria-label={`Retry upload for ${item.file.name}`}
									{disabled}
									onclick={() => retryUpload(item.id)}
								>
									<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
										<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
										<path d="M21 3v5h-5" />
									</svg>
								</AttachmentAction>
							{/if}
							<AttachmentAction
								class="wf-danger-btn"
								aria-label={`Remove ${item.file.name}`}
								{disabled}
								onclick={() => removeFile(item.id)}
							>
								<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
									<path d="M18 6 6 18M6 6l12 12" />
								</svg>
							</AttachmentAction>
						</AttachmentActions>
					</Attachment>
				</li>
			{/each}
		</ul>
	{/if}
</div>
