<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div
	class="flex w-52 flex-col gap-1.5 rounded-[10px] border-[0.5px] border-border bg-card px-4 py-3 text-card-foreground"
>
	<span class="text-xs text-muted-foreground">{zh ? "活跃组件" : "Active components"}</span>
	<div class="flex items-baseline gap-2">
		<span class="text-2xl font-semibold tracking-tight tabular-nums text-foreground">2,480</span>
		<span class="text-[11px] font-medium tabular-nums text-muted-foreground">+12%</span>
	</div>
	<span class="text-[11px] text-muted-foreground">{zh ? "等宽读数 · 仅变化位滚动" : "Tabular · Rolling digits"}</span>
</div>
