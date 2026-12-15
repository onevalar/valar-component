<script lang="ts">
	import StarIcon from "@lucide/svelte/icons/star";
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
	const stars = [true, true, true, true, false];
</script>

<div
	class="flex flex-col items-center gap-2 rounded-[10px] border-[0.5px] border-border bg-card px-5 py-4 text-card-foreground"
>
	<span class="text-xs font-medium text-foreground">{zh ? "交互体验评分" : "Experience rating"}</span>
	<div class="flex items-center gap-1.5">
		{#each stars as filled, i (i)}
			<StarIcon
				class="size-5 {filled ? 'fill-foreground text-foreground' : 'text-muted-foreground/45'}"
			/>
		{/each}
	</div>
	<span class="text-[11px] text-muted-foreground tabular-nums">4 / 5</span>
</div>
