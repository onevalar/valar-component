<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div
	class="flex w-full max-w-[310px] flex-col overflow-hidden rounded-[10px] border-[0.5px] border-border bg-card text-card-foreground"
>
	<div class="flex items-center justify-between border-b-[0.5px] border-border px-3.5 py-2.5">
		<div class="flex flex-col gap-0.5">
			<span class="text-xs font-medium">{zh ? "工作区通知" : "Workspace notifications"}</span>
			<span class="text-[11px] text-muted-foreground">
				{zh ? "有新分配议题时桌面提醒" : "Notify on newly assigned issues"}
			</span>
		</div>
		<Switch checked size="sm" />
	</div>
	<div class="flex items-center justify-between px-3.5 py-2.5">
		<div class="flex flex-col gap-0.5">
			<span class="text-xs font-medium">{zh ? "每周动态摘要" : "Weekly digest"}</span>
			<span class="text-[11px] text-muted-foreground">
				{zh ? "周一上午汇总未读动态" : "Summary sent Monday mornings"}
			</span>
		</div>
		<Switch size="sm" />
	</div>
</div>
