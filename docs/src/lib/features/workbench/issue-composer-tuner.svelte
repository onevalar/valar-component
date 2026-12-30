<script lang="ts">
	import { type Snippet } from "svelte";
	import ComponentTuner from "./component-tuner.svelte";
	import Choice from "./studio/choice.svelte";
	import TunerFrame from "./tuner-frame.svelte";
	import { wb } from "./copy.js";
	import { ISSUE_COMPOSER_SPEC, type ComposerValues } from "./issue-composer-tuning.js";
	import type { TunerCanvasState } from "./tuner.js";

	let { children }: { children: Snippet } = $props();
	// This affects only the frame. Keep the same document mounted so drafts survive resizing.
	const screens = {
		phone: [390, 844],
		desktop: [1440, 1024],
		large: [1920, 1440],
	} as const;
	let screen = $state<"auto" | keyof typeof screens>("auto");
	const dims = $derived(screen === "auto" ? null : screens[screen]);
</script>

{#snippet previewControls(container: HTMLElement | null)}
	<div class="flex w-full flex-wrap items-center justify-between gap-2 border-b pb-4">
		<span class="text-sm font-semibold">{wb("预览尺寸", "Preview size")}</span>
		<Choice
			{container}
			label={wb("预览尺寸", "Preview size")}
			value={screen}
			items={[
				{ value: "auto", label: wb("跟随画布", "Fit canvas") },
				{ value: "phone", label: wb("手机", "Phone") + " · 390 × 844" },
				{ value: "desktop", label: wb("桌面", "Desktop") + " · 1440 × 1024" },
				{ value: "large", label: wb("大屏", "Large") + " · 1920 × 1440" },
			]}
			onselect={(next) => (screen = next as typeof screen)}
		/>
	</div>
{/snippet}

{#snippet canvas(_pane: "current" | "before", state: TunerCanvasState<ComposerValues>)}
	<TunerFrame component="issue-composer" {state} width={dims?.[0]} height={dims?.[1]} />
{/snippet}

<ComponentTuner spec={ISSUE_COMPOSER_SPEC} {canvas} {previewControls} focused
	>{@render children()}</ComponentTuner
>
