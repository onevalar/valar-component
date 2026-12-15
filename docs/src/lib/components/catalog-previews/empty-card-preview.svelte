<script lang="ts">
	import InboxIcon from "@lucide/svelte/icons/inbox";
	import { getLocale } from "$lib/i18n/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex flex-col items-center gap-2.5 py-2 text-center">
	<div
		class="flex size-10 items-center justify-center rounded-[10px] border-[0.5px] border-dashed border-border bg-card text-muted-foreground"
	>
		<InboxIcon class="size-4" />
	</div>
	<div class="flex flex-col gap-0.5">
		<span class="text-xs font-medium text-foreground">
			{zh ? "暂无待处理议题" : "No assigned issues"}
		</span>
		<span class="text-[11px] text-muted-foreground">
			{zh ? "新建一条议题开始跟踪进度" : "Create an issue to get started"}
		</span>
	</div>
	<Button size="sm" variant="outline">{zh ? "新建议题" : "New issue"}</Button>
</div>
