<script lang="ts">
	import SlidersHorizontalIcon from "@lucide/svelte/icons/sliders-horizontal";
	import { getLocale } from "$lib/i18n/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex flex-col items-end gap-1.5 py-2">
	<div
		class="inline-flex h-7 items-center gap-1.5 rounded-full border-[0.5px] border-border bg-card px-2.5 text-xs font-medium text-foreground shadow-xs"
	>
		<SlidersHorizontalIcon class="size-3 text-muted-foreground" />
		<span>{zh ? "显示" : "Display"}</span>
	</div>
	<div
		class="flex w-60 flex-col gap-2.5 rounded-[12px] border-[0.5px] border-border bg-popover p-3 text-popover-foreground shadow-[0_6px_20px_rgb(0_0_0/0.1)]"
	>
		<div class="flex items-center justify-between text-xs">
			<span class="text-muted-foreground">{zh ? "分组" : "Grouping"}</span>
			<span class="rounded-md border-[0.5px] border-border bg-card px-2 py-0.5 font-medium">
				{zh ? "按状态" : "Status"}
			</span>
		</div>
		<div class="flex items-center justify-between text-xs">
			<span class="text-muted-foreground">{zh ? "排序" : "Ordering"}</span>
			<span class="rounded-md border-[0.5px] border-border bg-card px-2 py-0.5 font-medium">
				{zh ? "优先级" : "Priority"}
			</span>
		</div>
		<div class="h-[0.5px] bg-border"></div>
		<div class="flex items-center justify-between text-xs">
			<span>{zh ? "显示子议题" : "Sub-issues"}</span>
			<Switch checked size="sm" />
		</div>
	</div>
</div>
