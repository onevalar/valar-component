<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex w-full max-w-[300px] flex-col gap-2 py-2 text-left">
	<div class="text-lg font-semibold tracking-tight text-foreground">
		{zh ? "设计系统排版层级" : "Workspace Typography"}
	</div>
	<p class="text-xs leading-relaxed text-muted-foreground">
		{zh
			? "统一字号、字重与行高节奏，兼顾中文与等宽代码 "
			: "Consistent scale for headings, body copy, and inline "}
		<code class="rounded bg-muted px-1 py-0.5 font-mono text-[11px] text-foreground">Inter</code>
	</p>
	<div class="flex items-center gap-3 pt-1 text-[11px] text-muted-foreground tabular-nums">
		<span>H1 · 24px</span>
		<span>Body · 13px</span>
		<span>Caption · 11px</span>
	</div>
</div>
