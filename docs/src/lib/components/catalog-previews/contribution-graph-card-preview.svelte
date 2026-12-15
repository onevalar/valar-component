<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
	const grid = [
		[0, 1, 2, 1, 3, 2, 0, 1, 4, 2, 1, 3],
		[1, 2, 0, 3, 2, 4, 1, 2, 3, 1, 2, 4],
		[0, 1, 3, 4, 1, 2, 2, 0, 2, 3, 4, 2],
		[2, 0, 1, 2, 3, 1, 4, 3, 1, 2, 3, 1],
		[1, 3, 2, 1, 0, 2, 3, 4, 2, 1, 0, 2],
	];
	const levelClass = [
		"bg-muted/70 border-border/50",
		"bg-primary/20 border-primary/15",
		"bg-primary/45 border-primary/25",
		"bg-primary/70 border-primary/40",
		"bg-primary border-primary/60",
	];
</script>

<div class="flex flex-col gap-2 rounded-[10px] border-[0.5px] border-border bg-card p-3">
	<div class="grid grid-cols-12 gap-1">
		{#each grid as row, r (r)}
			{#each row as level, c (`${r}-${c}`)}
				<span class="size-3.5 rounded-[3px] border-[0.5px] {levelClass[level]}"></span>
			{/each}
		{/each}
	</div>
	<div class="flex items-center justify-between pt-0.5 text-[11px] text-muted-foreground">
		<span class="tabular-nums">{zh ? "本季 142 次贡献" : "142 contributions"}</span>
		<div class="flex items-center gap-1">
			<span>{zh ? "少" : "Less"}</span>
			{#each levelClass as cls, idx (idx)}
				<span class="size-2.5 rounded-[2px] border-[0.5px] {cls}"></span>
			{/each}
			<span>{zh ? "多" : "More"}</span>
		</div>
	</div>
</div>
