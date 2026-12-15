<script lang="ts">
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex items-center gap-1.5 text-xs">
	<span class="text-muted-foreground">{zh ? "工作区" : "Workspace"}</span>
	<ChevronRightIcon class="size-3 text-muted-foreground/70" />
	<span class="text-muted-foreground">{zh ? "设计系统" : "Design"}</span>
	<ChevronRightIcon class="size-3 text-muted-foreground/70" />
	<span class="font-medium text-foreground">VLR-12</span>
</div>
