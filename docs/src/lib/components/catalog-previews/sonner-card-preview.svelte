<script lang="ts">
	import CheckCircle2Icon from "@lucide/svelte/icons/check-circle-2";
	import XIcon from "@lucide/svelte/icons/x";
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex w-full max-w-[300px] flex-col gap-2 py-2">
	<div
		class="flex items-center gap-2.5 rounded-[10px] border-[0.5px] border-border bg-popover px-3 py-2.5 text-popover-foreground shadow-[0_6px_18px_rgb(0_0_0/0.09)]"
	>
		<CheckCircle2Icon class="size-4 shrink-0 text-foreground" />
		<div class="flex min-w-0 flex-1 flex-col">
			<span class="truncate text-xs font-medium">
				{zh ? "已复制议题编号" : "Issue ID copied"}
			</span>
			<span class="text-[11px] text-muted-foreground">VLR-42</span>
		</div>
		<span
			class="rounded-full border-[0.5px] border-border bg-card px-2 py-0.5 text-[11px] font-medium text-foreground"
		>
			{zh ? "撤销" : "Undo"}
		</span>
		<XIcon class="size-3.5 shrink-0 text-muted-foreground" />
	</div>
</div>
