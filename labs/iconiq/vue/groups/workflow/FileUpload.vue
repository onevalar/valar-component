<script setup lang="ts">
import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentMedia,
	AttachmentTitle,
} from "@valar/vue-ui/attachment";
import { Button } from "@valar/vue-ui/button";
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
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

const props = withDefaults(
	defineProps<{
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
	}>(),
	{
		disabled: false,
		multiple: true,
		preventDuplicates: false,
	},
);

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

const items = ref<FileUploadItem[]>(props.defaultValue?.length ? props.defaultValue.map(createItem) : []);
const isDragging = ref(false);
const inlineError = ref<string | null>(null);
const liveMessage = ref("");
const rootRef = ref<HTMLDivElement | null>(null);
const inputRef = ref<HTMLInputElement | null>(null);

let mounted = true;
const controllers = new Map<string, AbortController>();
let reportedSig = "";
let completedSig = "";

const shouldSimulate = computed(() => (props.simulateUpload ?? !props.onUpload) && !props.onUpload);
const atMaxFiles = computed(
	() => typeof props.maxFiles === "number" && props.maxFiles > 0 && items.value.length >= props.maxFiles,
);
const totalDone = computed(() => items.value.filter((it) => it.status === "done").length);
const hasError = computed(
	() => Boolean(inlineError.value) || items.value.some((it) => it.status === "error"),
);
const dzTitle = computed(() =>
	atMaxFiles.value && !isDragging.value
		? `Maximum of ${props.maxFiles} file${props.maxFiles === 1 ? "" : "s"} reached`
		: isDragging.value
			? "Release to upload"
			: "Drop, click, or paste to upload",
);
const dzHint = computed(() =>
	buildDropzoneHint({ accept: props.accept, maxFiles: props.maxFiles, maxSize: props.maxSize }),
);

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
	items.value = items.value.map((it) => (it.id === id ? { ...it, ...patch } : it));
}

async function runUpload(id: string) {
	if (!props.onUpload || controllers.has(id)) return;
	const target = items.value.find((it) => it.id === id);
	if (!target) return;
	const controller = new AbortController();
	controllers.set(id, controller);
	updateItem(id, { status: "uploading", progress: 0, error: undefined }, controller);
	try {
		await props.onUpload(target.file, {
			signal: controller.signal,
			setProgress: (p) => updateItem(id, { progress: clampProgress(p) }, controller),
		});
		if (!mounted || controller.signal.aborted || controllers.get(id) !== controller) return;
		updateItem(id, { status: "done", progress: 100 }, controller);
		liveMessage.value = `${target.file.name} upload complete`;
	} catch (err) {
		if (!mounted || controller.signal.aborted || controllers.get(id) !== controller) return;
		const msg = err instanceof Error ? err.message : "Upload failed";
		updateItem(id, { status: "error", error: msg, progress: 0 }, controller);
		liveMessage.value = `${target.file.name} upload failed`;
	} finally {
		if (controllers.get(id) === controller) controllers.delete(id);
	}
}

function queueUploads() {
	if (!props.onUpload) return;
	for (const it of items.value) {
		if (it.status === "uploading" && !controllers.has(it.id)) {
			runUpload(it.id);
		}
	}
}

function addFiles(incoming: FileList | File[]) {
	const list = Array.from(incoming);
	if (props.disabled) {
		inlineError.value = "File upload is disabled.";
		props.onReject?.(list, "disabled", "File upload is disabled.");
		return;
	}
	const existing = new Set(items.value.map((it) => fileSignature(it.file)));
	const validation = validateIncomingFiles({
		accept: props.accept,
		currentCount: items.value.length,
		files: list,
		maxFiles: props.maxFiles,
		maxSize: props.maxSize,
		multiple: props.multiple,
		preventDuplicates: props.preventDuplicates,
		existingSignatures: existing,
		validateFile: props.validateFile,
	});
	if (validation.rejected.length > 0) {
		const msg = validation.rejectionMessages[0] ?? "Some files were rejected.";
		inlineError.value = msg;
		props.onReject?.(validation.rejected, validation.reason, msg);
	} else {
		inlineError.value = null;
	}
	if (validation.accepted.length === 0) return;
	const created = validation.accepted.map(createItem);
	const combined = props.multiple ? [...created, ...items.value] : created.slice(0, 1);
	const next = typeof props.maxFiles === "number" ? combined.slice(0, props.maxFiles) : combined;
	const keptIds = new Set(next.map((it) => it.id));
	for (const old of items.value) {
		if (!keptIds.has(old.id)) {
			abortItem(old.id);
			revokePreview(old);
		}
	}
	items.value = next;
	liveMessage.value = `${created.length} file(s) added`;
}

function removeFile(id: string) {
	if (props.disabled) return;
	const target = items.value.find((it) => it.id === id);
	if (!target) return;
	abortItem(id);
	revokePreview(target);
	const next = items.value.filter((it) => it.id !== id);
	items.value = next;
	props.onFileRemove?.(
		target.file,
		next.map((it) => it.file),
	);
}

function clearAll() {
	if (props.disabled || items.value.length === 0) return;
	for (const it of items.value) {
		abortItem(it.id);
		revokePreview(it);
	}
	items.value = [];
	inlineError.value = null;
}

function retryUpload(id: string) {
	if (props.disabled) return;
	abortItem(id);
	if (props.onUpload) {
		runUpload(id);
		return;
	}
	updateItem(id, { status: "uploading", progress: 0, error: undefined });
}

function onPaste(e: ClipboardEvent) {
	if (props.disabled || !rootRef.value?.contains(document.activeElement)) return;
	const pasted = Array.from(e.clipboardData?.files ?? []);
	if (pasted.length === 0) return;
	e.preventDefault();
	addFiles(pasted);
}

watch(
	items,
	(list) => {
		syncInputFiles(inputRef.value, list);
		queueUploads();
		const sig = list.map((it) => it.id).join("|");
		if (reportedSig !== sig) {
			reportedSig = sig;
			props.onFilesChange?.(list.map((it) => it.file));
		}
		if (list.length === 0) {
			completedSig = "";
		} else if (!list.some((it) => it.status !== "done") && completedSig !== sig) {
			completedSig = sig;
			props.onUploadComplete?.(list.map((it) => it.file));
		}
	},
	{ immediate: true },
);

watch(
	shouldSimulate,
	(active, _prev, onCleanup) => {
		if (!active) return;
		const stepMs = isReducedMotion() ? 40 : 240;
		const timer = window.setInterval(() => {
			let changed = false;
			const next = items.value.map((it) => {
				if (it.status !== "uploading") return it;
				changed = true;
				const p = Math.min(100, it.progress + 28);
				return p >= 100
					? { ...it, progress: 100, status: "done" as const }
					: { ...it, progress: p };
			});
			if (changed) items.value = next;
		}, stepMs);
		onCleanup(() => window.clearInterval(timer));
	},
	{ immediate: true },
);

onMounted(() => {
	mounted = true;
	rootRef.value?.addEventListener("paste", onPaste);
	queueUploads();
});

onUnmounted(() => {
	mounted = false;
	rootRef.value?.removeEventListener("paste", onPaste);
	for (const ctrl of controllers.values()) ctrl.abort();
	controllers.clear();
	for (const it of items.value) revokePreview(it);
});

function progressOffset(item: FileUploadItem) {
	const p = item.status === "done" ? 100 : item.progress;
	return RING_C - (clampProgress(p) / 100) * RING_C;
}
</script>

<template>
	<div ref="rootRef" class="wf-shell">
		<div
			role="button"
			:tabindex="disabled || atMaxFiles ? -1 : 0"
			aria-label="Upload files"
			:aria-disabled="disabled || atMaxFiles || undefined"
			:aria-invalid="hasError || undefined"
			:data-dragging="isDragging ? 'true' : 'false'"
			:data-error="hasError ? 'true' : 'false'"
			class="wf-fu-dropzone wf-focusable"
			@click="
				() => {
					if (!disabled && !atMaxFiles) inputRef?.click();
				}
			"
			@keydown="
				(e: KeyboardEvent) => {
					if (!disabled && !atMaxFiles && (e.key === 'Enter' || e.key === ' ')) {
						e.preventDefault();
						inputRef?.click();
					}
				}
			"
			@dragenter.prevent="
				() => {
					if (!disabled && !atMaxFiles) isDragging = true;
				}
			"
			@dragover.prevent="
				(e: DragEvent) => {
					if (!disabled && !atMaxFiles && e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
				}
			"
			@dragleave.prevent="
				(e: DragEvent) => {
					const rel = e.relatedTarget as Node | null;
					const cur = e.currentTarget as HTMLElement | null;
					if (!rel || !cur?.contains(rel)) isDragging = false;
				}
			"
			@drop.prevent="
				(e: DragEvent) => {
					isDragging = false;
					if (!disabled && !atMaxFiles && e.dataTransfer?.files?.length) {
						addFiles(e.dataTransfer.files);
					}
				}
			"
		>
			<input
				ref="inputRef"
				:id="uid"
				type="file"
				:name="name"
				:accept="accept"
				:multiple="multiple"
				:disabled="disabled"
				tabindex="-1"
				aria-hidden="true"
				style="display: none"
				@change="
					(e) => {
						const el = e.target as HTMLInputElement;
						if (!disabled && el.files?.length) {
							addFiles(el.files);
							el.value = '';
						}
					}
				"
			/>
			<div class="wf-fu-stack" aria-hidden="true">
				<span class="wf-fu-stack-back" />
				<span class="wf-fu-stack-mid" />
				<span class="wf-fu-stack-front">
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
						<path d="M5 12h14M12 5v14" />
					</svg>
				</span>
			</div>
			<div class="wf-fu-dz-text">
				<p class="wf-fu-dz-title">{{ dzTitle }}</p>
				<p class="wf-fu-dz-hint">{{ dzHint }}</p>
			</div>
			<span class="wf-fu-browse" aria-hidden="true">Browse ↗</span>
		</div>

		<p v-if="inlineError" class="wf-fu-error" role="alert">{{ inlineError }}</p>
		<p class="wf-sr-only" aria-live="polite">{{ liveMessage }}</p>

		<template v-if="items.length > 0">
			<div class="wf-fu-list-head">
				<span class="wf-fu-lib" :id="`${uid}-lib`">Library</span>
				<div style="display: flex; align-items: center; gap: 6px">
					<Button variant="ghost" size="xs" :disabled="disabled" @click="clearAll">
						Clear all
					</Button>
					<span>
						<strong>{{ totalDone }}</strong> of {{ items.length }} ready
					</span>
				</div>
			</div>
			<ul class="wf-list" :aria-labelledby="`${uid}-lib`">
				<li v-for="item in items" :key="item.id">
					<Attachment :state="item.status" size="sm" class="wf-fu-row">
						<AttachmentMedia :variant="item.preview ? 'image' : 'icon'" class="wf-fu-thumb">
							<img v-if="item.preview" :src="item.preview" alt="" aria-hidden="true" />
							<template v-else>
								<svg
									class="wf-fu-ring"
									role="progressbar"
									:aria-label="`Upload progress for ${item.file.name}`"
									aria-valuemin="0"
									aria-valuemax="100"
									:aria-valuenow="Math.round(item.status === 'done' ? 100 : item.progress)"
									viewBox="0 0 36 36"
								>
									<circle cx="18" cy="18" :r="RING_R" fill="none" stroke="var(--border)" stroke-width="2.2" />
									<circle
										class="wf-fu-ring-bar"
										cx="18"
										cy="18"
										:r="RING_R"
										fill="none"
										stroke="var(--primary)"
										stroke-width="2.2"
										stroke-linecap="round"
										:stroke-dasharray="RING_C"
										:stroke-dashoffset="progressOffset(item)"
									/>
								</svg>
								<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
									<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
									<path d="M14 2v4a2 2 0 0 0 2 2h4" />
								</svg>
							</template>
						</AttachmentMedia>
						<AttachmentContent class="wf-fu-meta">
							<div class="wf-fu-name-row">
								<AttachmentTitle class="wf-fu-name">{{ item.file.name }}</AttachmentTitle>
								<span v-if="item.status === 'done'" class="wf-fu-done-dot" aria-hidden="true">
									<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5">
										<path d="M20 6 9 17l-5-5" />
									</svg>
								</span>
							</div>
							<AttachmentDescription class="wf-fu-sub">
								<span style="text-transform: uppercase">{{ kindOfFile(item.file) }}</span>
								<span>·</span>
								<span>{{ formatBytes(item.file.size) }}</span>
								<span v-if="item.status === 'uploading'" class="wf-fu-status-end">
									{{ Math.round(item.progress) }}%
								</span>
								<span
									v-if="item.status === 'error' && item.error"
									class="wf-fu-status-end"
									data-error="true"
									role="alert"
								>
									{{ item.error }}
								</span>
							</AttachmentDescription>
						</AttachmentContent>
						<AttachmentActions class="wf-fu-actions">
							<AttachmentAction
								v-if="item.status === 'error'"
								:aria-label="`Retry upload for ${item.file.name}`"
								:disabled="disabled"
								@click="retryUpload(item.id)"
							>
								<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
									<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
									<path d="M21 3v5h-5" />
								</svg>
							</AttachmentAction>
							<AttachmentAction
								class="wf-danger-btn"
								:aria-label="`Remove ${item.file.name}`"
								:disabled="disabled"
								@click="removeFile(item.id)"
							>
								<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
									<path d="M18 6 6 18M6 6l12 12" />
								</svg>
							</AttachmentAction>
						</AttachmentActions>
					</Attachment>
				</li>
			</ul>
		</template>
	</div>
</template>
