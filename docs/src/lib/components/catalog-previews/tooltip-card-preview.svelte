<script lang="ts">
	import HistoryIcon from "@lucide/svelte/icons/history";
	import { getLocale } from "$lib/i18n/index.js";
	import { Kbd } from "$lib/registry/ui/kbd/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex flex-col items-center gap-2 py-4">
	<div
		class="inline-flex items-center gap-2 rounded-[8px] border-[0.5px] border-border bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-[0_4px_12px_rgb(0_0_0/0.08)]"
	>
		<span>{zh ? "查看对话历史" : "Chat history"}</span>
		<Kbd class="text-[10px]">H</Kbd>
	</div>
	<div
		class="flex size-8 items-center justify-center rounded-[8px] border-[0.5px] border-border bg-accent text-foreground"
	>
		<HistoryIcon class="size-4" />
	</div>
</div>
