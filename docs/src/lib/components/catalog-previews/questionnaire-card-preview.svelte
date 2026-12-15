<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
	const options = $derived(
		zh
			? [
					{ key: "A", title: "统一对话组件视觉", desc: "改用中性灰白气泡与 0.5 px 描边", selected: true },
					{ key: "B", title: "保留多套变体预设", desc: "在文档中按场景分开展示", selected: false },
				]
			: [
					{ key: "A", title: "Unify chat visuals", desc: "Neutral bubbles with 0.5 px borders", selected: true },
					{ key: "B", title: "Keep preset variants", desc: "Document each style by context", selected: false },
				]
	);
</script>

<div class="flex w-full max-w-[320px] flex-col gap-2 py-1">
	<span class="text-xs font-medium text-foreground">
		{zh ? "选择优先推进的方案" : "Choose the next direction"}
	</span>
	{#each options as opt (opt.key)}
		<div
			class="flex items-center justify-between gap-2 rounded-lg border-[0.5px] px-3 py-2 {opt.selected
				? 'border-foreground/25 bg-accent/60'
				: 'border-border bg-card'}"
		>
			<div class="flex min-w-0 flex-col gap-0.5">
				<span class="text-xs font-medium text-foreground">{opt.title}</span>
				<span class="truncate text-[11px] text-muted-foreground">{opt.desc}</span>
			</div>
			<span
				class="flex size-5 shrink-0 items-center justify-center rounded-full border-[0.5px] border-border bg-background text-[10px] font-medium text-muted-foreground"
			>
				{opt.key}
			</span>
		</div>
	{/each}
</div>
