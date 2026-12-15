<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import PencilIcon from "@lucide/svelte/icons/pencil";
	import Trash2Icon from "@lucide/svelte/icons/trash-2";
	import { getLocale } from "$lib/i18n/index.js";
	import { Kbd } from "$lib/registry/ui/kbd/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex flex-col items-start gap-1.5 py-2">
	<div
		class="inline-flex h-7 items-center gap-1.5 rounded-full border-[0.5px] border-border bg-card px-3 text-xs font-medium text-foreground shadow-xs"
	>
		<span>{zh ? "操作" : "Actions"}</span>
		<ChevronDownIcon class="size-3 text-muted-foreground" />
	</div>
	<div
		class="flex w-52 flex-col gap-0.5 rounded-[12px] border-[0.5px] border-border bg-popover p-1.5 text-popover-foreground shadow-[0_6px_20px_rgb(0_0_0/0.1)]"
	>
		<div class="flex h-7 items-center gap-2 rounded-[7px] bg-accent px-2 text-xs font-medium text-accent-foreground">
			<PencilIcon class="size-3.5 text-muted-foreground" />
			<span>{zh ? "编辑议题" : "Edit issue"}</span>
			<Kbd class="ml-auto text-[10px]">E</Kbd>
		</div>
		<div class="flex h-7 items-center gap-2 rounded-[7px] px-2 text-xs text-foreground">
			<CopyIcon class="size-3.5 text-muted-foreground" />
			<span>{zh ? "复制编号" : "Copy ID"}</span>
			<Kbd class="ml-auto text-[10px]">⌘C</Kbd>
		</div>
		<div class="my-1 h-[0.5px] bg-border"></div>
		<div class="flex h-7 items-center gap-2 rounded-[7px] px-2 text-xs text-destructive">
			<Trash2Icon class="size-3.5" />
			<span>{zh ? "删除" : "Delete"}</span>
		</div>
	</div>
</div>
