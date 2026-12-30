<script lang="ts" generics="V extends TunerValues">
	import { onMount, tick } from "svelte";
	import { z } from "zod";
	import { wb } from "$lib/features/workbench/copy.js";
	import { getLocale, localizeHref } from "$lib/i18n/index.js";
	import { ScrollArea } from "$lib/registry/ui/scroll-area/index.js";
	import { FRAME_TOKENS, frameTokensSchema } from "./tuner-frame.js";
	import type { TunerCanvasState, TunerValues } from "./tuner.js";

	let {
		component,
		state: canvasState,
		width,
		height,
	}: {
		component: "sidebar" | "sonner" | "issue-composer" | "edge-aura";
		state: TunerCanvasState<V>;
		width?: number;
		height?: number;
	} = $props();

	let frame: HTMLIFrameElement;
	let hostWidth = $state(0);
	let hostHeight = $state(0);
	const fit = $derived(
		width && height && hostWidth && hostHeight
			? Math.min(1, hostWidth / width, hostHeight / height)
			: 1
	);
	let ready = $state(false);
	let applied = $state(0);
	let revision = 0;
	let last = "";
	const messageType = $derived(`valar-${component}-preview`);
	const response = z.discriminatedUnion("action", [
		z.object({ type: z.string(), action: z.literal("ready") }).strict(),
		z.object({ type: z.string(), action: z.literal("request-close") }).strict(),
		z
			.object({
				type: z.string(),
				action: z.literal("applied"),
				revision: z.number().int().positive(),
			})
			.strict(),
	]);

	onMount(() => {
		function receive(event: MessageEvent) {
			if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
			const parsed = response.safeParse(event.data);
			if (!parsed.success || parsed.data.type !== messageType) return;
			if (parsed.data.action === "ready") {
				last = "";
				ready = true;
				send();
			} else if (parsed.data.action === "applied") {
				if (parsed.data.revision === revision) applied = revision;
			} else if (ready && document.hasFocus()) {
				canvasState.requestClose();
			}
		}
		window.addEventListener("message", receive);
		connect();
		return () => window.removeEventListener("message", receive);
	});

	function connect() {
		// SSR frames may finish loading before their parent hydrates. Initiate the same
		// handshake on mount and on navigation rather than relying on one early ready.
		frame?.contentWindow?.postMessage({ type: messageType, action: "connect" }, location.origin);
	}

	function send() {
		if (!ready || !frame?.contentWindow) return;
		const computed = getComputedStyle(frame);
		const tokens = frameTokensSchema.parse(
			Object.fromEntries(FRAME_TOKENS.map((name) => [name, computed.getPropertyValue(name).trim()]))
		);
		const next = {
			style: canvasState.style,
			dark: canvasState.dark,
			overrides: canvasState.overrides,
			tokens,
		};
		const serialized = JSON.stringify(next);
		if (serialized === last) return;
		last = serialized;
		frame.contentWindow.postMessage(
			// JSON also unwraps Svelte state proxies before the structured-clone boundary.
			{ type: messageType, action: "update", revision: ++revision, ...JSON.parse(serialized) },
			location.origin
		);
	}

	$effect(() => {
		// Read reactive inputs before the tick; inherited dark tokens settle with the figure.
		void canvasState.overrides;
		void canvasState.dark;
		void canvasState.style;
		void ready;
		let active = true;
		tick().then(() => {
			if (active) send();
		});
		return () => {
			active = false;
		};
	});
</script>

<ScrollArea appearance="settings" type="hover" orientation="horizontal" class="w-full min-w-0">
	{#if !ready}<p role="status" class="p-3 text-xs text-muted-foreground">
			{wb("正在载入独立预览…", "Loading standalone preview…")}
		</p>{/if}
	<div
		class={component === "issue-composer" ? "composer-frame relative overflow-clip" : "contents"}
		bind:clientWidth={hostWidth}
		bind:clientHeight={hostHeight}
	>
		<iframe
			bind:this={frame}
			onload={connect}
			src={localizeHref(`/${component}-preview`, getLocale())}
			title={component === "edge-aura"
				? wb("流光视口预览", "Edge Aura viewport")
				: component === "issue-composer"
					? wb("新建问题弹窗预览", "Issue composer preview")
					: component === "sidebar"
						? wb("Sidebar 应用壳独立预览", "Standalone sidebar application shell preview")
						: wb("Sonner 通知独立预览", "Standalone Sonner notification preview")}
			class={[
				"block max-w-none border-0",
				component === "edge-aura"
					? "h-[clamp(312px,58dvh,584px)] rounded-xl"
					: component === "issue-composer"
						? "absolute top-1/2 left-1/2 h-full rounded-xl"
						: "h-[640px]",
			]}
			style:transform={component === "issue-composer"
				? `translate(-50%, -50%) scale(${fit})`
				: undefined}
			style:height={height ? `${height}px` : undefined}
			style:width={width ? `${width}px` : "100%"}
			data-preview-frame={component}
			data-preview-applied={applied}
		></iframe>
	</div>
</ScrollArea>

<style>
	.composer-frame {
		height: clamp(376px, 68dvh, 740px);
	}
	@media (max-width: 755px) and (min-height: 491px), (max-width: 634px) {
		.composer-frame {
			height: max(298px, calc((100dvh - 54px) * 0.56 - 28px));
		}
	}
</style>
