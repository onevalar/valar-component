<script lang="ts">
	import CircleDotIcon from "@lucide/svelte/icons/circle-dot";
	import FlagIcon from "@lucide/svelte/icons/flag";
	import PaperclipIcon from "@lucide/svelte/icons/paperclip";
	import { getLocale } from "$lib/i18n/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex h-60 w-full items-center justify-center bg-foreground/[0.04] p-3 dark:bg-black/40">
	<div
		class="flex w-full max-w-[325px] flex-col gap-2.5 rounded-[12px] border-[0.5px] border-border bg-popover p-3.5 text-popover-foreground shadow-[0_8px_24px_rgb(0_0_0/0.12)]"
	>
		<div class="flex items-center gap-1.5 text-[11px] text-muted-foreground">
			<span class="rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-foreground">VLR</span>
			<span>›</span>
			<span>{zh ? "新建议题" : "New issue"}</span>
		</div>
		<div class="flex flex-col gap-1">
			<span class="text-[13px] font-semibold text-foreground">
				{zh ? "统一对话组件默认视觉规范" : "Unify default chat visuals"}
			</span>
			<span class="text-xs text-muted-foreground">
				{zh ? "添加描述、复现步骤或附件…" : "Add description, steps, or files…"}
			</span>
		</div>
		<div class="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px]">
			<span class="inline-flex items-center gap-1 rounded-full border-[0.5px] border-border bg-card px-2 py-0.5 text-foreground">
				<CircleDotIcon class="size-3 text-muted-foreground" />
				{zh ? "待办" : "Todo"}
			</span>
			<span class="inline-flex items-center gap-1 rounded-full border-[0.5px] border-border bg-card px-2 py-0.5 text-foreground">
				<FlagIcon class="size-3 text-muted-foreground" />
				{zh ? "高优先" : "High"}
			</span>
		</div>
		<div class="flex items-center justify-between border-t-[0.5px] border-border pt-2.5">
			<PaperclipIcon class="size-3.5 text-muted-foreground" />
			<div class="flex items-center gap-2">
				<span class="flex items-center gap-1.5 text-[11px] text-muted-foreground">
					<Switch size="sm" />
					{zh ? "继续创建" : "Create more"}
				</span>
				<Button size="sm" variant="secondary">{zh ? "创建" : "Create"}</Button>
			</div>
		</div>
	</div>
</div>
