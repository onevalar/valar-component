<script lang="ts">
	import { onMount } from "svelte";
	import { getLocale, localizeHref } from "$lib/i18n/index.js";
	import {
		initialExample,
		fromCanvas,
		type CanvasMessage,
		type Example,
		type View,
		type Scene,
	} from "./canvas.js";
	import { difference, type Base, type Scheme, type Values } from "./theme.js";
	import { wb } from "../copy.js";
	import type { TokenOverride } from "../token-overrides.js";

	let {
		base,
		scheme,
		view,
		scene,
		display,
		values,
		baseline,
	}: {
		base: Base;
		scheme: Scheme;
		view: View;
		scene: Scene;
		display: "single" | "dual" | "compare";
		values: Values;
		baseline: Values;
	} = $props();

	type Pane = "draft" | "other";
	const panes = $derived<Pane[]>(display === "single" ? ["draft"] : ["other", "draft"]);
	const frames = $state<Partial<Record<Pane, HTMLIFrameElement>>>({});
	let example = $state.raw<Example>(initialExample);
	let ratio = 0;
	let lastView = "";
	const overrides = $derived<TokenOverride>(difference(base, values));
	const before = $derived<TokenOverride>(difference(base, baseline));
	function title(pane: Pane) {
		if (display === "compare")
			return pane === "draft" ? wb("当前草稿", "Draft") : wb("库内版本", "Library");
		return mode(pane) === "light"
			? wb("浅色画布", "Light preview")
			: wb("深色画布", "Dark preview");
	}
	function mode(pane: Pane): Scheme {
		return display === "dual" ? (pane === "other" ? "light" : "dark") : scheme;
	}
	function send(pane: Pane, msg: CanvasMessage) {
		frames[pane]?.contentWindow?.postMessage(msg, location.origin);
	}
	function applyTheme(pane: Pane) {
		send(pane, {
			kind: "theme",
			base,
			scheme: mode(pane),
			override: pane === "other" && display === "compare" ? before : overrides,
		});
	}
	$effect(() => {
		for (const pane of panes) applyTheme(pane);
	});
	$effect(() => {
		const key = view + "-" + scene;
		if (lastView !== key) {
			ratio = 0;
			lastView = key;
		}
		for (const pane of panes) send(pane, { kind: "view", view, scene });
	});
	onMount(() => {
		function receive(event: MessageEvent) {
			if (event.origin !== location.origin) return;
			const pane = panes.find((p) => frames[p]?.contentWindow === event.source);
			if (!pane) return;
			const result = fromCanvas.safeParse(event.data);
			if (!result.success) return;
			const msg = result.data;
			const other = pane === "draft" ? "other" : "draft";
			if (msg.kind === "ready") {
				applyTheme(pane);
				send(pane, { kind: "view", view, scene });
				send(pane, { kind: "sample", example });
				send(pane, { kind: "scroll", fraction: ratio });
			} else if (msg.kind === "scroll") {
				ratio = msg.fraction;
				send(other, msg);
			} else {
				example = { ...example, ...msg.patch };
				send(other, { kind: "sample", example });
			}
		}
		window.addEventListener("message", receive);
		return () => window.removeEventListener("message", receive);
	});
</script>

<div class="stage" class:pair={display !== "single"}>
	{#each panes as pane (pane)}
		<div class="flex min-h-0 min-w-0 flex-col" data-pane={pane}>
			{#if display !== "single"}
				<div
					class="flex h-8 shrink-0 items-center justify-center gap-1.5 border-b border-border bg-card text-xs font-medium text-muted-foreground"
				>
					<span
						class="size-2.5 rounded-full border border-border"
						style:background-color={mode(pane) === "light" ? "white" : "#19191b"}
					></span>
					{title(pane)}
				</div>
			{/if}
			<iframe
				bind:this={frames[pane]}
				title={title(pane)}
				src={localizeHref("/theme-canvas", getLocale())}
				onload={() => send(pane, { kind: "connect" })}
				class="min-h-0 w-full flex-1 border-0"
			></iframe>
		</div>
	{/each}
</div>

<style>
	.stage {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		grid-template-rows: minmax(0, 1fr);
		min-height: 0;
		flex: 1;
	}
	.pair {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1px;
		background: var(--border);
	}
	@media (max-width: 950px) {
		.pair {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: repeat(2, minmax(0, 1fr));
		}
	}
</style>
