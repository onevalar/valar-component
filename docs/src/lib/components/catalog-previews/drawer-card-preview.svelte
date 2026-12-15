<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex h-60 w-full items-end justify-center bg-foreground/[0.04] px-3 pt-6 dark:bg-black/40">
	<div
		class="flex w-full max-w-[320px] flex-col gap-3 rounded-t-[14px] border-x-[0.5px] border-t-[0.5px] border-border bg-popover px-4 pt-2.5 pb-4 text-popover-foreground shadow-[0_-4px_20px_rgb(0_0_0/0.08)]"
	>
		<div class="mx-auto h-1 w-9 rounded-full bg-border"></div>
		<div class="flex flex-col gap-0.5">
			<span class="text-[13px] font-semibold">{zh ? "视图筛选" : "Display options"}</span>
			<span class="text-xs text-muted-foreground">
				{zh ? "调整当前列表的展示维度" : "Configure visible list properties"}
			</span>
		</div>
		<div class="flex flex-col divide-y divide-border/70 border-t-[0.5px] border-border pt-1">
			<div class="flex items-center justify-between py-2 text-xs">
				<span>{zh ? "显示已完成议题" : "Show completed"}</span>
				<Switch checked size="sm" />
			</div>
			<div class="flex items-center justify-between pt-2 text-xs">
				<span>{zh ? "隐藏空分组" : "Hide empty groups"}</span>
				<Switch size="sm" />
			</div>
		</div>
	</div>
</div>
