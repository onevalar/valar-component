<script lang="ts">
	import ChevronLeftIcon from "@lucide/svelte/icons/chevron-left";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex items-center gap-2.5 py-2">
	<span
		class="flex size-7 shrink-0 items-center justify-center rounded-full border-[0.5px] border-border bg-card text-muted-foreground"
	>
		<ChevronLeftIcon class="size-3.5" />
	</span>
	<div class="flex items-center gap-2">
		<div
			class="flex h-28 w-44 flex-col justify-between rounded-[10px] border-[0.5px] border-border bg-card p-3 shadow-xs"
		>
			<div class="flex items-center justify-between text-[11px] text-muted-foreground tabular-nums">
				<span>01 / 05</span>
				<span class="size-1.5 rounded-full bg-foreground"></span>
			</div>
			<div class="flex flex-col gap-0.5">
				<span class="text-xs font-medium text-foreground">
					{zh ? "深浅主题令牌" : "Theme Tokens"}
				</span>
				<span class="text-[11px] text-muted-foreground">
					{zh ? "语义中性灰阶与对比度" : "Semantic neutral scale"}
				</span>
			</div>
		</div>
	</div>
	<span
		class="flex size-7 shrink-0 items-center justify-center rounded-full border-[0.5px] border-border bg-card text-foreground"
	>
		<ChevronRightIcon class="size-3.5" />
	</span>
</div>
