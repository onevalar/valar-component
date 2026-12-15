<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
	const rows = $derived(
		zh
			? [
					{ id: "VLR-42", title: "统一按钮圆角规范", status: "进行中" },
					{ id: "VLR-39", title: "深色主题对比度复核", status: "已完成" },
					{ id: "VLR-35", title: "数字输入交互优化", status: "待办" },
				]
			: [
					{ id: "VLR-42", title: "Unify button radius rules", status: "In progress" },
					{ id: "VLR-39", title: "Dark contrast review", status: "Done" },
					{ id: "VLR-35", title: "Number field interactions", status: "Todo" },
				]
	);
</script>

<div
	class="w-full max-w-[330px] overflow-hidden rounded-[10px] border-[0.5px] border-border bg-card text-xs"
>
	<div
		class="grid grid-cols-[56px_1fr_56px] border-b-[0.5px] border-border bg-muted/40 px-3 py-1.5 text-[11px] font-medium text-muted-foreground"
	>
		<span>{zh ? "编号" : "ID"}</span>
		<span>{zh ? "标题" : "Title"}</span>
		<span class="text-right">{zh ? "状态" : "Status"}</span>
	</div>
	{#each rows as row, i (row.id)}
		<div
			class="grid grid-cols-[56px_1fr_56px] items-center px-3 py-2 {i < rows.length - 1
				? 'border-b-[0.5px] border-border/70'
				: ''}"
		>
			<span class="font-mono text-[11px] text-muted-foreground tabular-nums">{row.id}</span>
			<span class="truncate text-foreground">{row.title}</span>
			<span class="text-right text-[11px] text-muted-foreground">{row.status}</span>
		</div>
	{/each}
</div>
