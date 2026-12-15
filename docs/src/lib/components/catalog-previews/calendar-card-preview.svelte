<script lang="ts">
	import ChevronLeftIcon from "@lucide/svelte/icons/chevron-left";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
	const weekdays = $derived(
		zh ? ["一", "二", "三", "四", "五", "六", "日"] : ["M", "T", "W", "T", "F", "S", "S"]
	);
	const days = [
		1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26,
		27, 28,
	];
</script>

<div
	class="flex w-60 flex-col gap-2 rounded-[10px] border-[0.5px] border-border bg-card p-3 text-card-foreground"
>
	<div class="flex items-center justify-between text-xs font-medium">
		<span class="flex size-5 items-center justify-center rounded-md text-muted-foreground">
			<ChevronLeftIcon class="size-3" />
		</span>
		<span>{zh ? "2026 年 12 月" : "December 2026"}</span>
		<span class="flex size-5 items-center justify-center rounded-md text-muted-foreground">
			<ChevronRightIcon class="size-3" />
		</span>
	</div>
	<div class="grid grid-cols-7 gap-y-1 text-center text-[10px] text-muted-foreground">
		{#each weekdays as day (day)}
			<span>{day}</span>
		{/each}
		{#each days as d (d)}
			<span
				class="mx-auto flex size-5 items-center justify-center rounded-full text-[11px] tabular-nums {d ===
				14
					? 'border-[0.5px] border-border text-foreground'
					: d === 15
						? 'bg-foreground font-medium text-background'
						: 'text-foreground/85'}"
			>
				{d}
			</span>
		{/each}
	</div>
</div>
