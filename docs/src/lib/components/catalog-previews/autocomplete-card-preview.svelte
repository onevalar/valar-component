<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
	const items = $derived(
		zh
			? [
					{ label: "设计系统", active: true },
					{ label: "深浅主题", active: false },
					{ label: "表单校验", active: false },
				]
			: [
					{ label: "Design System", active: true },
					{ label: "Dark Theme", active: false },
					{ label: "Form Validation", active: false },
				]
	);
</script>

<div class="flex w-60 flex-col gap-1.5 py-2">
	<div
		class="flex h-8 items-center gap-2 rounded-[8px] border-[0.5px] border-ring bg-card px-2.5 text-xs text-foreground shadow-xs"
	>
		<SearchIcon class="size-3.5 text-muted-foreground" />
		<span>{zh ? "设计" : "Design"}</span>
		<span class="h-3.5 w-[1px] bg-foreground/70"></span>
	</div>
	<div
		class="flex flex-col gap-0.5 rounded-[10px] border-[0.5px] border-border bg-popover p-1 text-popover-foreground shadow-[0_6px_18px_rgb(0_0_0/0.09)]"
	>
		{#each items as item (item.label)}
			<div
				class="flex h-7 items-center rounded-[6px] px-2 text-xs {item.active
					? 'bg-accent font-medium text-accent-foreground'
					: 'text-foreground'}"
			>
				{item.label}
			</div>
		{/each}
	</div>
</div>
