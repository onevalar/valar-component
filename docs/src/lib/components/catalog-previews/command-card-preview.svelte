<script lang="ts">
	import CircleDotIcon from "@lucide/svelte/icons/circle-dot";
	import FolderIcon from "@lucide/svelte/icons/folder";
	import SearchIcon from "@lucide/svelte/icons/search";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import { getLocale } from "$lib/i18n/index.js";
	import { Kbd } from "$lib/registry/ui/kbd/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div
	class="flex w-full max-w-[300px] flex-col overflow-hidden rounded-[12px] border-[0.5px] border-border bg-popover text-popover-foreground shadow-[0_8px_24px_rgb(0_0_0/0.1)]"
>
	<div class="flex h-9 items-center gap-2 border-b-[0.5px] border-border px-3 text-xs text-muted-foreground">
		<SearchIcon class="size-3.5 shrink-0" />
		<span>{zh ? "输入命令或搜索…" : "Type a command or search…"}</span>
		<Kbd class="ml-auto text-[10px]">⌘K</Kbd>
	</div>
	<div class="flex flex-col gap-0.5 p-1.5">
		<div class="flex h-7 items-center gap-2 rounded-[7px] bg-accent px-2 text-xs font-medium text-accent-foreground">
			<CircleDotIcon class="size-3.5 text-muted-foreground" />
			<span>{zh ? "新建议题" : "Create new issue"}</span>
			<Kbd class="ml-auto text-[10px]">C</Kbd>
		</div>
		<div class="flex h-7 items-center gap-2 rounded-[7px] px-2 text-xs text-foreground">
			<FolderIcon class="size-3.5 text-muted-foreground" />
			<span>{zh ? "跳转到项目" : "Go to projects"}</span>
			<Kbd class="ml-auto text-[10px]">G P</Kbd>
		</div>
		<div class="flex h-7 items-center gap-2 rounded-[7px] px-2 text-xs text-foreground">
			<SettingsIcon class="size-3.5 text-muted-foreground" />
			<span>{zh ? "工作区设置" : "Workspace settings"}</span>
			<Kbd class="ml-auto text-[10px]">G S</Kbd>
		</div>
	</div>
</div>
