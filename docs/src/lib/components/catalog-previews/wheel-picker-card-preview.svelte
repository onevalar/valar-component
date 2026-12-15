<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
	const rows = [
		{ label: "10:00", style: "text-muted-foreground/50 text-xs" },
		{ label: "11:00", style: "text-muted-foreground text-xs" },
		{ label: "12:00", style: "bg-accent font-medium text-foreground text-[13px]" },
		{ label: "13:00", style: "text-muted-foreground text-xs" },
		{ label: "14:00", style: "text-muted-foreground/50 text-xs" },
	];
</script>

<div class="flex w-44 flex-col gap-1.5 py-1">
	<span class="text-[11px] text-muted-foreground">{zh ? "提醒时间" : "Reminder time"}</span>
	<div class="flex flex-col overflow-hidden rounded-[10px] border-[0.5px] border-border bg-card py-1">
		{#each rows as row (row.label)}
			<div class="flex h-7 items-center justify-center tabular-nums {row.style}">
				{row.label}
			</div>
		{/each}
	</div>
</div>
