<script lang="ts">
	import Pause from "@lucide/svelte/icons/pause";
	import Play from "@lucide/svelte/icons/play";
	import Sparkles from "@lucide/svelte/icons/sparkles";
	import { onMount } from "svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { EdgeAura } from "$lib/registry/ui/edge-aura/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { wb } from "../copy.js";
	import {
		auraDefaults,
		auraOptions,
		auraPalette,
		auraOrigin,
		type AuraValues,
	} from "../edge-aura-tuning.js";
	import type { TunerCanvasState } from "../tuner.js";

	let {
		state: canvas,
		viewport = false,
	}: { state: TunerCanvasState<AuraValues>; viewport?: boolean } = $props();
	const previewId = $props.id();
	const prefix = "valar-preview-" + previewId;
	let host = $state<HTMLElement>();
	const mountedTokens = $derived.by(() => {
		if (!host || canvas.tokens?.length) return canvas.tokens;
		void canvas.dark;
		const computed = getComputedStyle(host);
		return [
			"primary",
			"destructive",
			"foreground",
			"muted",
			...Array.from({ length: 5 }, (_, i) => "chart-" + (i + 1)),
		].map((key) => ({ name: "--" + key, value: computed.getPropertyValue("--" + key).trim() }));
	});

	function point(event: PointerEvent) {
		if (!host || !active || reduced) return;
		const rect = host.getBoundingClientRect();
		const x = event.clientX - (viewport ? 0 : rect.x);
		const y = event.clientY - (viewport ? 0 : rect.y);
		window.dispatchEvent(new CustomEvent(prefix + ":tap", { detail: { x, y } }));
		aura?.kindle(x, y);
	}
	function key(event: KeyboardEvent) {
		if (!active || reduced || event.metaKey || event.ctrlKey || event.altKey) return;
		window.dispatchEvent(new CustomEvent(prefix + ":key", { detail: { code: event.code } }));
	}
	function replay() {
		if (!host || !active || reduced) return;
		aura?.kindle(
			kindleOrigin?.x ?? (viewport ? window.innerWidth : host.clientWidth) / 2,
			kindleOrigin?.y ?? 0
		);
	}
	const values = $derived(Object.assign({}, auraDefaults, canvas.overrides));
	const palette = $derived(auraPalette(values, mountedTokens));
	const options = $derived(auraOptions(values, canvas.dark));
	const kindleOrigin = $derived(auraOrigin(values));
	let active = $state(true);
	let typing = $state(false);
	let reduced = $state(false);
	let savedAt = $state(0);
	let timer: ReturnType<typeof setTimeout>;
	let aura = $state<{ kindle: (x: number, y: number) => void }>();
	onMount(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		function sync() {
			reduced = query.matches;
		}
		sync();
		query.addEventListener("change", sync);
		return () => {
			clearTimeout(timer);
			query.removeEventListener("change", sync);
		};
	});
	function type() {
		clearTimeout(timer);
		typing = true;
		timer = setTimeout(() => (typing = false), 1800);
	}
	function pulse() {
		clearTimeout(timer);
		typing = false;
		savedAt = Date.now();
	}
</script>

<div
	class="mx-auto grid w-full max-w-[540px] gap-4"
	data-aura-playground
	data-palette={values.palette}
	data-paused={!active}
>
	<div
		bind:this={host}
		class={[
			"relative flex flex-col items-center justify-center gap-5 px-7 text-card-foreground",
			viewport
				? "min-h-32 py-5"
				: "min-h-[clamp(200px,36dvh,352px)] overflow-hidden rounded-xl border bg-card py-10",
		]}
	>
		<EdgeAura
			bind:this={aura}
			{palette}
			{kindleOrigin}
			mode={viewport ? "viewport" : "container"}
			eventPrefix={prefix}
			quiescentFps={values.throttle === "on" ? Number(values.fps) : false}
			{options}
			{active}
			{savedAt}
			state={typing ? "typing" : "idle"}
		/>
		<div class="relative grid w-full max-w-[260px] justify-items-center gap-4">
			<Sparkles class="size-6 text-muted-foreground" strokeWidth={1.6} />
			<Input
				aria-label={wb("试用输入", "Try typing")}
				placeholder={wb("输入文字试试…", "Start typing…")}
				onpointerdown={point}
				onkeydown={key}
				oninput={type}
			/>
		</div>
	</div>
	{#if reduced}
		<p class="text-center text-xs text-muted-foreground">
			{wb("已跟随系统减弱动态效果", "Motion reduced by system settings")}
		</p>
	{:else}
		<div class="flex flex-wrap items-center justify-center gap-2">
			<Button
				variant="outline"
				size="sm"
				aria-pressed={typing}
				disabled={!active}
				onclick={() => {
					clearTimeout(timer);
					typing = !typing;
				}}>{wb("模拟输入", "Simulate typing")}</Button
			>
			<Button variant="outline" size="sm" disabled={!active} onclick={replay}
				>{wb("重播入场", "Replay entrance")}</Button
			>
			<Button variant="outline" size="sm" disabled={!active} onclick={pulse}
				>{wb("保存脉冲", "Save pulse")}</Button
			>
			<Button variant="ghost" size="sm" onclick={() => (active = !active)}>
				{#if active}<Pause />{wb("暂停", "Pause")}{:else}<Play />{wb("继续", "Resume")}{/if}
			</Button>
		</div>
	{/if}
</div>
