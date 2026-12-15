<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
	const columns = $derived(
		zh
			? [
					{ title: "计划中", count: 2, items: ["组件形状规范", "浅深主题对比"] },
					{ title: "进行中", count: 2, items: ["AI 对话套件", "数值输入优化"] },
					{ title: "已完成", count: 1, items: ["工作台调参修复"] },
				]
			: [
					{ title: "Planned", count: 2, items: ["Shape tokens", "Contrast audit"] },
					{ title: "In progress", count: 2, items: ["AI chat kit", "Number field"] },
					{ title: "Done", count: 1, items: ["Tuner fixes"] },
				]
	);
</script>

<div
	class="flex w-full max-w-[340px] flex-col gap-2 rounded-[10px] border-[0.5px] border-border bg-card p-2.5 text-card-foreground"
>
	<div class="flex items-center justify-between border-b-[0.5px] border-border pb-1.5 text-[11px]">
		<div class="flex items-center gap-1">
			<span class="rounded-full bg-accent px-2 py-0.5 font-medium text-foreground">
				{zh ? "看板" : "Board"}
			</span>
			<span class="px-1.5 text-muted-foreground">{zh ? "列表" : "List"}</span>
			<span class="px-1.5 text-muted-foreground">{zh ? "时间线" : "Timeline"}</span>
		</div>
		<span class="text-[10px] text-muted-foreground tabular-nums">Q4</span>
	</div>
	<div class="grid grid-cols-3 gap-1.5">
		{#each columns as col (col.title)}
			<div class="flex flex-col gap-1.5 rounded-md bg-muted/45 p-1.5">
				<div class="flex items-center justify-between text-[10px] text-muted-foreground">
					<span class="font-medium text-foreground">{col.title}</span>
					<span class="tabular-nums">{col.count}</span>
				</div>
				{#each col.items as item (item)}
					<div
						class="rounded-md border-[0.5px] border-border bg-card px-1.5 py-1 text-[10px] leading-tight text-foreground"
					>
						{item}
					</div>
				{/each}
			</div>
		{/each}
	</div>
</div>
