<script lang="ts">
	import CircleDotIcon from "@lucide/svelte/icons/circle-dot";
	import MessageSquareIcon from "@lucide/svelte/icons/message-square";
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div
	class="flex w-full max-w-[335px] flex-col gap-2.5 rounded-[10px] border-[0.5px] border-border bg-card p-3 text-card-foreground"
>
	<div class="flex items-center justify-between text-[11px] text-muted-foreground">
		<span class="font-mono tabular-nums">VLR-42</span>
		<div class="flex items-center gap-1.5">
			<span class="inline-flex items-center gap-1 rounded-full border-[0.5px] border-border bg-muted/60 px-2 py-0.5 text-[10px] text-foreground">
				<CircleDotIcon class="size-2.5" />
				{zh ? "进行中" : "In progress"}
			</span>
			<span class="flex size-5 items-center justify-center rounded-full bg-secondary text-[10px] font-medium text-foreground">
				JL
			</span>
		</div>
	</div>
	<div class="flex flex-col gap-1">
		<span class="text-[13px] font-semibold tracking-tight text-foreground">
			{zh ? "收拢 AI 对话组件到统一套件" : "Consolidate AI chat primitives"}
		</span>
		<p class="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
			{zh
				? "统一气泡、消息、附件与滚动容器的默认灰白表面与 0.5 px 边框规范。"
				: "Align bubble, message, attachment, and scroller surfaces to 0.5 px workspace tokens."}
		</p>
	</div>
	<div class="flex items-center gap-1.5 border-t-[0.5px] border-border pt-2 text-[11px] text-muted-foreground">
		<MessageSquareIcon class="size-3" />
		<span>{zh ? "2 条讨论 · 刚更新" : "2 comments · Updated just now"}</span>
	</div>
</div>
