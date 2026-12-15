<script lang="ts">
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import CheckIcon from "@lucide/svelte/icons/check";
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import FileCodeIcon from "@lucide/svelte/icons/file-code";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import GlobeIcon from "@lucide/svelte/icons/globe";
	import ImageIcon from "@lucide/svelte/icons/image";
	import MicIcon from "@lucide/svelte/icons/mic";
	import PaperclipIcon from "@lucide/svelte/icons/paperclip";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import SparklesIcon from "@lucide/svelte/icons/sparkles";
	import SquareIcon from "@lucide/svelte/icons/square";
	import UploadIcon from "@lucide/svelte/icons/upload";
	import XIcon from "@lucide/svelte/icons/x";
	import { onDestroy } from "svelte";
	import { prefersReducedMotion } from "svelte/motion";
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let {
		send = "Send",
		stopGenerating = "Stop generating",
		lowText = "Low",
		effortText = "Effort",
		highText = "High",
		mediumText = "Medium",
		attachFiles = "Add attachments or tools",
		uploadLocalFiles = "Upload images or files",
		insertSampleFiles = "Insert sample attachments",
		webSearch = "Web search",
		deepThink = "Deep think",
		voiceInput = "Voice input",
		cancelRecording = "Cancel recording",
		confirmRecording = "Confirm & transcribe",
		recordingLabel = "Listening",
		transcribingLabel = "Transcribing voice…",
		dropHint = "Drop files here to attach",
		uploadingLabel = "Uploading…",
		generatingStatus = "Agent is generating a reply… Click Stop to cancel.",
		sentStatus = "Sent",
		stoppedStatus = "Generation stopped.",
		withAttachments = "{0} attachment(s)",
		sampleTranscript = "Review the spacing and contrast of the settings dialog in dark mode, and keep focus borders inset.",
		remove0 = "Remove {0}",
		model0 = "Model: {0}",
		effort0 = "Effort: {0}",
		askTheAgentToChangeYour = "Ask the agent, drop files, or paste an image…",
	} = $props();

	type AttachmentFile = {
		id: string;
		name: string;
		meta: string;
		kind: "image" | "code" | "doc";
		previewUrl?: string;
		revokeOnCleanup?: boolean;
		uploading?: boolean;
	};

	const SAMPLE_IMAGE_DATA_URL =
		"data:image/svg+xml;utf8," +
		encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
				<rect width="96" height="96" rx="14" fill="#18191d"/>
				<rect x="10" y="12" width="22" height="72" rx="6" fill="#23252b"/>
				<rect x="38" y="12" width="48" height="16" rx="5" fill="#23252b"/>
				<rect x="38" y="34" width="48" height="50" rx="6" fill="#23252b"/>
				<rect x="44" y="42" width="28" height="5" rx="2.5" fill="#6b7280"/>
				<rect x="44" y="53" width="36" height="4" rx="2" fill="#3f434e"/>
				<rect x="44" y="62" width="22" height="4" rx="2" fill="#3f434e"/>
				<circle cx="74" cy="72" r="5" fill="#3b82f6"/>
			</svg>`
		);

	const providers = [
		{
			name: "OpenAI",
			models: [
				{ id: "gpt-5", name: "GPT-5" },
				{ id: "gpt-5-mini", name: "GPT-5 mini" },
			],
		},
		{
			name: "Anthropic",
			models: [
				{ id: "claude-sonnet-4-5", name: "Claude Sonnet 4.5" },
				{ id: "claude-haiku-4-5", name: "Claude Haiku 4.5" },
			],
		},
	];

	const models = providers.flatMap((provider) => provider.models);

	const efforts = $derived([
		{ id: "low", name: lowText },
		{ id: "medium", name: mediumText },
		{ id: "high", name: highText },
	]);

	let text = $state("");
	let files = $state<AttachmentFile[]>([]);
	let model = $state(models[0].id);
	let effort = $state("medium");
	let webSearchOn = $state(false);
	let deepThinkOn = $state(false);
	let isDragging = $state(false);
	let dragDepth = 0;

	let voiceState = $state<"idle" | "recording" | "transcribing">("idle");
	let voiceSeconds = $state(0);
	const BAR_COUNT = 18;
	let waveBars = $state<number[]>(Array.from({ length: BAR_COUNT }, () => 22));

	let generating = $state(false);
	let statusNote = $state("");

	let form = $state<HTMLFormElement | null>(null);
	let fileInput = $state<HTMLInputElement | null>(null);
	let textareaEl = $state<HTMLTextAreaElement | null>(null);

	let voiceTick: ReturnType<typeof setInterval> | undefined;
	let waveTick: ReturnType<typeof setInterval> | undefined;
	let transcribeTimer: ReturnType<typeof setTimeout> | undefined;
	let genTimer: ReturnType<typeof setTimeout> | undefined;
	const uploadTimers = new Set<ReturnType<typeof setTimeout>>();

	let mediaStream: MediaStream | null = null;
	let audioCtx: AudioContext | null = null;
	let analyser: AnalyserNode | null = null;
	let freqData: Uint8Array<ArrayBuffer> | null = null;

	const currentModel = $derived(models.find((item) => item.id === model) ?? models[0]);
	const currentEffort = $derived(efforts.find((item) => item.id === effort) ?? efforts[1]);
	const readyFiles = $derived(files.filter((item) => !item.uploading));
	const canSend = $derived(
		voiceState === "idle" &&
			!generating &&
			(text.trim().length > 0 || readyFiles.length > 0)
	);

	function formatSize(bytes: number) {
		if (bytes < 1024) return `${bytes} B`;
		if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
		return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
	}

	function formatTimer(totalSec: number) {
		const mm = String(Math.floor(totalSec / 60)).padStart(2, "0");
		const ss = String(totalSec % 60).padStart(2, "0");
		return `${mm}:${ss}`;
	}

	function detectKind(file: File): AttachmentFile["kind"] {
		if (file.type.startsWith("image/")) return "image";
		if (/\.(ts|tsx|js|jsx|svelte|vue|css|json|html|py|go|rs)$/i.test(file.name)) return "code";
		return "doc";
	}

	function addFiles(list: Iterable<File>) {
		const incoming: AttachmentFile[] = [];
		for (const file of list) {
			const kind = detectKind(file);
			const id = crypto.randomUUID();
			const previewUrl = kind === "image" ? URL.createObjectURL(file) : undefined;
			incoming.push({
				id,
				name: file.name,
				meta: formatSize(file.size),
				kind,
				previewUrl,
				revokeOnCleanup: Boolean(previewUrl),
				uploading: true,
			});
		}
		if (incoming.length === 0) return;
		files = [...files, ...incoming];
		for (const item of incoming) {
			const timer = setTimeout(() => {
				uploadTimers.delete(timer);
				files = files.map((entry) =>
					entry.id === item.id ? { ...entry, uploading: false } : entry
				);
			}, 480);
			uploadTimers.add(timer);
		}
	}

	function insertSamples() {
		const samples: AttachmentFile[] = [
			{
				id: crypto.randomUUID(),
				name: "settings-dark.png",
				meta: "PNG · 340 KB",
				kind: "image",
				previewUrl: SAMPLE_IMAGE_DATA_URL,
				uploading: true,
			},
			{
				id: crypto.randomUUID(),
				name: "tokens.css",
				meta: "CSS · 8 KB",
				kind: "code",
				uploading: true,
			},
		];
		files = [...files, ...samples];
		for (const item of samples) {
			const timer = setTimeout(() => {
				uploadTimers.delete(timer);
				files = files.map((entry) =>
					entry.id === item.id ? { ...entry, uploading: false } : entry
				);
			}, 450);
			uploadTimers.add(timer);
		}
	}

	function removeFile(id: string) {
		const target = files.find((item) => item.id === id);
		if (target?.revokeOnCleanup && target.previewUrl) {
			URL.revokeObjectURL(target.previewUrl);
		}
		files = files.filter((item) => item.id !== id);
	}

	function onAttach(event: Event & { currentTarget: HTMLInputElement }) {
		const selected = event.currentTarget.files;
		if (!selected) return;
		addFiles(Array.from(selected));
		event.currentTarget.value = "";
	}

	function onPaste(event: ClipboardEvent) {
		const pasted = event.clipboardData?.files;
		if (pasted && pasted.length > 0) {
			event.preventDefault();
			addFiles(Array.from(pasted));
		}
	}

	function onDragEnter(event: DragEvent) {
		if (!event.dataTransfer?.types.includes("Files")) return;
		event.preventDefault();
		dragDepth += 1;
		isDragging = true;
	}

	function onDragOver(event: DragEvent) {
		if (!event.dataTransfer?.types.includes("Files")) return;
		event.preventDefault();
	}

	function onDragLeave(event: DragEvent) {
		if (!event.dataTransfer?.types.includes("Files")) return;
		dragDepth = Math.max(0, dragDepth - 1);
		if (dragDepth === 0) isDragging = false;
	}

	function onDrop(event: DragEvent) {
		event.preventDefault();
		dragDepth = 0;
		isDragging = false;
		const dropped = event.dataTransfer?.files;
		if (dropped && dropped.length > 0) {
			addFiles(Array.from(dropped));
		}
	}

	function cleanupAudio() {
		clearInterval(voiceTick);
		clearInterval(waveTick);
		voiceTick = undefined;
		waveTick = undefined;
		if (mediaStream) {
			for (const track of mediaStream.getTracks()) track.stop();
			mediaStream = null;
		}
		if (audioCtx) {
			void audioCtx.close();
			audioCtx = null;
		}
		analyser = null;
		freqData = null;
	}

	async function startRecording() {
		if (generating || voiceState !== "idle") return;
		voiceState = "recording";
		voiceSeconds = 0;
		statusNote = "";

		voiceTick = setInterval(() => {
			voiceSeconds += 1;
		}, 1000);

		let phase = 0;
		const tickWave = () => {
			if (prefersReducedMotion.current) {
				waveBars = Array.from({ length: BAR_COUNT }, (_, i) => (i % 2 === 0 ? 52 : 30));
				return;
			}
			if (analyser && freqData) {
				analyser.getByteFrequencyData(freqData);
				let peak = 0;
				for (let i = 0; i < freqData.length; i++) {
					if (freqData[i] > peak) peak = freqData[i];
				}
				if (peak >= 8) {
					waveBars = Array.from({ length: BAR_COUNT }, (_, i) => {
						const val = freqData![Math.min(i + 1, freqData!.length - 1)] ?? 0;
						return Math.max(20, Math.min(100, Math.round((val / 255) * 100)));
					});
					return;
				}
			}
			phase += 0.42;
			waveBars = Array.from({ length: BAR_COUNT }, (_, i) => {
				const wave =
					Math.sin(phase + i * 0.65) * 0.45 +
					Math.sin(phase * 1.7 + i * 1.1) * 0.35 +
					0.5;
				const envelope = Math.sin(((i + 1) / (BAR_COUNT + 1)) * Math.PI);
				return Math.max(20, Math.min(96, Math.round((22 + wave * 68) * (0.48 + envelope * 0.62))));
			});
		};

		tickWave();
		waveTick = setInterval(tickWave, 90);

		// Attempt real microphone metering without blocking the visual waveform.
		try {
			if (navigator.mediaDevices?.getUserMedia) {
				mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
				if (voiceState !== "recording") {
					cleanupAudio();
					return;
				}
				audioCtx = new AudioContext();
				const source = audioCtx.createMediaStreamSource(mediaStream);
				analyser = audioCtx.createAnalyser();
				analyser.fftSize = 64;
				source.connect(analyser);
				freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
			}
		} catch {
			// Graceful fallback to simulated waveform in preview or permission-denied contexts.
		}
	}

	function cancelVoice() {
		cleanupAudio();
		clearTimeout(transcribeTimer);
		voiceState = "idle";
		voiceSeconds = 0;
	}

	function confirmVoice() {
		cleanupAudio();
		voiceState = "transcribing";
		clearTimeout(transcribeTimer);
		transcribeTimer = setTimeout(() => {
			voiceState = "idle";
			voiceSeconds = 0;
			text = text.trim() ? `${text.trim()} ${sampleTranscript}` : sampleTranscript;
			textareaEl?.focus();
		}, 550);
	}

	function stopGeneration() {
		clearTimeout(genTimer);
		generating = false;
		statusNote = stoppedStatus;
	}

	function onSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (generating) {
			stopGeneration();
			return;
		}
		if (!canSend) return;

		const count = readyFiles.length;
		const extras = [
			count > 0 ? withAttachments.replace("{0}", String(count)) : "",
			webSearchOn ? webSearch : "",
			deepThinkOn ? deepThink : "",
		].filter(Boolean);

		for (const item of files) {
			if (item.revokeOnCleanup && item.previewUrl) URL.revokeObjectURL(item.previewUrl);
		}
		text = "";
		files = [];
		generating = true;
		statusNote = generatingStatus;

		clearTimeout(genTimer);
		genTimer = setTimeout(() => {
			generating = false;
			statusNote = extras.length > 0 ? `${sentStatus} · ${extras.join(" · ")}` : sentStatus;
		}, 2400);
	}

	onDestroy(() => {
		cleanupAudio();
		clearTimeout(transcribeTimer);
		clearTimeout(genTimer);
		for (const timer of uploadTimers) clearTimeout(timer);
		for (const item of files) {
			if (item.revokeOnCleanup && item.previewUrl) URL.revokeObjectURL(item.previewUrl);
		}
	});
</script>

<div class="mx-auto flex w-full max-w-xl flex-col gap-2.5 py-6">
	<form
		bind:this={form}
		onsubmit={onSubmit}
		ondragenter={onDragEnter}
		ondragover={onDragOver}
		ondragleave={onDragLeave}
		ondrop={onDrop}
		class="relative"
	>
		<input
			bind:this={fileInput}
			type="file"
			multiple
			class="sr-only"
			tabindex={-1}
			onchange={onAttach}
		/>
		<InputGroup.Root appearance="composer" class="relative overflow-hidden">
			{#if isDragging}
				<div
					class="pointer-events-none absolute inset-1.5 z-20 flex items-center justify-center gap-2 rounded-[8px] border border-dashed border-foreground/30 bg-card/95 text-xs font-medium text-foreground backdrop-blur-xs"
				>
					<UploadIcon class="size-3.5 text-muted-foreground" />
					<span>{dropHint}</span>
				</div>
			{/if}

			{#if files.length > 0}
				<InputGroup.Addon align="block-start" class="flex-wrap gap-1.5 pb-1">
					{#each files as file (file.id)}
						<Attachment.Root size="sm" state={file.uploading ? "uploading" : "done"}>
							<Attachment.Media variant={file.kind === "image" && !file.uploading ? "image" : "icon"}>
								{#if file.uploading}
									<Spinner aria-hidden="true" aria-label={null} />
								{:else if file.kind === "image" && file.previewUrl}
									<img src={file.previewUrl} alt={file.name} class="size-full object-cover" />
								{:else if file.kind === "code"}
									<FileCodeIcon />
								{:else}
									<FileTextIcon />
								{/if}
							</Attachment.Media>
							<Attachment.Content>
								<Attachment.Title>{file.name}</Attachment.Title>
								<Attachment.Description>
									{file.uploading ? uploadingLabel : file.meta}
								</Attachment.Description>
							</Attachment.Content>
							<Attachment.Actions>
								<Attachment.Action
									aria-label={remove0.replace("{0}", () => String(file.name))}
									onclick={() => removeFile(file.id)}
								>
									<XIcon />
								</Attachment.Action>
							</Attachment.Actions>
						</Attachment.Root>
					{/each}
				</InputGroup.Addon>
			{/if}

			<InputGroup.Textarea
				bind:ref={textareaEl}
				bind:value={text}
				name="prompt"
				placeholder={askTheAgentToChangeYour}
				rows={2}
				readonly={voiceState !== "idle"}
				onpaste={onPaste}
				onkeydown={(event) => {
					if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
						event.preventDefault();
						form?.requestSubmit();
					}
				}}
			/>

			<InputGroup.Addon align="block-end" class="min-h-7">
				{#if voiceState === "recording"}
					<div class="flex w-full items-center gap-2.5">
						<InputGroup.Button
							type="button"
							size="icon-xs"
							shape="pill"
							variant="ghost"
							class="size-6 shrink-0 rounded-full p-0 text-muted-foreground hover:bg-accent hover:text-foreground [&_svg]:size-3.5"
							aria-label={cancelRecording}
							onclick={cancelVoice}
						>
							<XIcon />
						</InputGroup.Button>
						<div class="flex items-center gap-1.5 text-xs text-muted-foreground">
							<span class="size-1.5 rounded-full bg-destructive motion-safe:animate-pulse"></span>
							<span class="hidden sm:inline">{recordingLabel}</span>
						</div>
						<div
							aria-hidden="true"
							class="flex h-5 flex-1 items-center justify-center gap-[3px] px-2"
						>
							{#each waveBars as level, index (index)}
								<span
									class="w-[2px] rounded-full bg-foreground/75 transition-[height] duration-100 motion-reduce:transition-none"
									style:height="{level}%"
								></span>
							{/each}
						</div>
						<span class="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
							{formatTimer(voiceSeconds)}
						</span>
						<InputGroup.Button
							type="button"
							size="icon-xs"
							shape="pill"
							variant="default"
							class="size-6 shrink-0 rounded-full bg-foreground p-0 text-background hover:bg-foreground/90 [&_svg]:size-3.5"
							aria-label={confirmRecording}
							onclick={confirmVoice}
						>
							<CheckIcon />
						</InputGroup.Button>
					</div>
				{:else if voiceState === "transcribing"}
					<div class="flex w-full items-center gap-2 text-xs text-muted-foreground">
						<Spinner class="size-3.5" aria-hidden="true" aria-label={null} />
						<span>{transcribingLabel}</span>
					</div>
				{:else}
					<div class="flex min-w-0 flex-wrap items-center gap-1">
						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props })}
									<InputGroup.Button
										{...props}
										type="button"
										size="icon-xs"
										shape="pill"
										variant="ghost"
										class="size-6 rounded-full p-0 text-muted-foreground hover:bg-accent hover:text-foreground [&_svg]:size-3.5"
										aria-label={attachFiles}
									>
										<PlusIcon />
									</InputGroup.Button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="start" side="top" class="w-48">
								<DropdownMenu.Item onSelect={() => fileInput?.click()}>
									<PaperclipIcon />
									{uploadLocalFiles}
								</DropdownMenu.Item>
								<DropdownMenu.Item onSelect={insertSamples}>
									<ImageIcon />
									{insertSampleFiles}
								</DropdownMenu.Item>
								<DropdownMenu.Separator />
								<DropdownMenu.CheckboxItem bind:checked={webSearchOn}>
									<GlobeIcon />
									{webSearch}
								</DropdownMenu.CheckboxItem>
								<DropdownMenu.CheckboxItem bind:checked={deepThinkOn}>
									<SparklesIcon />
									{deepThink}
								</DropdownMenu.CheckboxItem>
							</DropdownMenu.Content>
						</DropdownMenu.Root>

						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props })}
									<InputGroup.Button
										{...props}
										type="button"
										size="xs"
										shape="pill"
										variant="ghost"
										aria-label={model0.replace("{0}", () => String(currentModel.name))}
										class="h-6 rounded-full px-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
									>
										{currentModel.name}
										<ChevronDownIcon class="size-3 opacity-60" />
									</InputGroup.Button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="start" side="top" class="w-48">
								<DropdownMenu.RadioGroup bind:value={model}>
									{#each providers as provider, index (provider.name)}
										{#if index > 0}
											<DropdownMenu.Separator />
										{/if}
										<DropdownMenu.Group>
											<DropdownMenu.Label>{provider.name}</DropdownMenu.Label>
											{#each provider.models as item (item.id)}
												<DropdownMenu.RadioItem value={item.id} closeOnSelect>
													{item.name}
												</DropdownMenu.RadioItem>
											{/each}
										</DropdownMenu.Group>
									{/each}
								</DropdownMenu.RadioGroup>
							</DropdownMenu.Content>
						</DropdownMenu.Root>

						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props })}
									<InputGroup.Button
										{...props}
										type="button"
										size="xs"
										shape="pill"
										variant="ghost"
										aria-label={effort0.replace("{0}", () => String(currentEffort.name))}
										class="h-6 rounded-full px-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
									>
										<span>{effortText}</span>
										{currentEffort.name}
										<ChevronDownIcon class="size-3 opacity-60" />
									</InputGroup.Button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="start" side="top" class="w-36">
								<DropdownMenu.Group>
									<DropdownMenu.Label>{effortText}</DropdownMenu.Label>
									<DropdownMenu.RadioGroup bind:value={effort}>
										{#each efforts as item (item.id)}
											<DropdownMenu.RadioItem value={item.id} closeOnSelect>
												{item.name}
											</DropdownMenu.RadioItem>
										{/each}
									</DropdownMenu.RadioGroup>
								</DropdownMenu.Group>
							</DropdownMenu.Content>
						</DropdownMenu.Root>

						{#if webSearchOn}
							<InputGroup.Button
								type="button"
								size="xs"
								shape="pill"
								variant="secondary"
								class="h-6 gap-1 rounded-full px-2 text-[11px] font-medium"
								onclick={() => (webSearchOn = false)}
							>
								<GlobeIcon class="size-3" />
								<span>{webSearch}</span>
							</InputGroup.Button>
						{/if}
						{#if deepThinkOn}
							<InputGroup.Button
								type="button"
								size="xs"
								shape="pill"
								variant="secondary"
								class="h-6 gap-1 rounded-full px-2 text-[11px] font-medium"
								onclick={() => (deepThinkOn = false)}
							>
								<SparklesIcon class="size-3" />
								<span>{deepThink}</span>
							</InputGroup.Button>
						{/if}
					</div>

					<div class="ml-auto flex items-center gap-1.5">
						<InputGroup.Button
							type="button"
							size="icon-xs"
							shape="pill"
							variant="ghost"
							disabled={generating}
							class="size-6 rounded-full p-0 text-muted-foreground hover:bg-accent hover:text-foreground [&_svg]:size-3.5"
							aria-label={voiceInput}
							onclick={startRecording}
						>
							<MicIcon />
						</InputGroup.Button>
						{#if generating}
							<InputGroup.Button
								type="button"
								size="icon-xs"
								shape="pill"
								variant="default"
								class="size-6 rounded-full bg-foreground p-0 text-background hover:bg-foreground/90 [&_svg]:size-2.5"
								aria-label={stopGenerating}
								onclick={stopGeneration}
							>
								<SquareIcon class="fill-current" />
							</InputGroup.Button>
						{:else}
							<InputGroup.Button
								type="submit"
								size="icon-xs"
								shape="pill"
								variant="default"
								class="size-6 rounded-full bg-foreground p-0 text-background hover:bg-foreground/90 disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 [&_svg]:size-3.5"
								disabled={!canSend}
								aria-label={send}
							>
								<ArrowUpIcon />
							</InputGroup.Button>
						{/if}
					</div>
				{/if}
			</InputGroup.Addon>
		</InputGroup.Root>
	</form>

	{#if statusNote}
		<p role="status" class="px-1 text-xs text-muted-foreground">
			{statusNote}
		</p>
	{/if}
</div>
