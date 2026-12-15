<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import FileCodeIcon from "@lucide/svelte/icons/file-code";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import FolderOpenIcon from "@lucide/svelte/icons/folder-open";
</script>

<div
	class="flex w-64 flex-col gap-0.5 rounded-[10px] border-[0.5px] border-border bg-card p-2 text-xs text-card-foreground"
>
	<div class="flex h-6 items-center gap-1.5 rounded-md px-1.5 text-foreground">
		<ChevronDownIcon class="size-3 text-muted-foreground" />
		<FolderOpenIcon class="size-3.5 text-muted-foreground" />
		<span class="font-medium">src</span>
	</div>
	<div class="flex h-6 items-center gap-1.5 rounded-md pl-5 pr-1.5 text-foreground">
		<ChevronDownIcon class="size-3 text-muted-foreground" />
		<FolderOpenIcon class="size-3.5 text-muted-foreground" />
		<span>ui</span>
	</div>
	<div class="flex h-6 items-center gap-1.5 rounded-md bg-accent pl-9 pr-2 font-medium text-accent-foreground">
		<FileCodeIcon class="size-3.5 text-muted-foreground" />
		<span>Button.svelte</span>
	</div>
	<div class="flex h-6 items-center gap-1.5 rounded-md pl-9 pr-2 text-muted-foreground">
		<FileCodeIcon class="size-3.5" />
		<span>Input.svelte</span>
	</div>
	<div class="flex h-6 items-center gap-1.5 rounded-md px-1.5 text-muted-foreground">
		<span class="size-3"></span>
		<FileTextIcon class="size-3.5" />
		<span>README.md</span>
	</div>
</div>
